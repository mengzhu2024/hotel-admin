<template>
<div>
  <el-form :inline="true" :model="queryParam">
    <el-form-item label="入住用户">
      <el-input size="small" v-model="queryParam.userName" width="370px" />
    </el-form-item>
    <el-form-item label="房间号">
      <el-input size="small" v-model="queryParam.roomName" width="370px" />
    </el-form-item>
    <el-form-item label="状态">
      <el-select size="small" v-model="queryParam.status" filterable clearable width="370px">
        <el-option key="未退房" label="未退房" value="未退房" />
        <el-option key="已退房" label="已退房" value="已退房" />
        </el-select>
    </el-form-item>
    <el-form-item>
      <el-button size="small" type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
    </el-form-item>
  </el-form>
  <el-table :data="tableData" border style="width: 100%">
    <el-table-column prop="user.name" label="入住用户" align="center" />
    <el-table-column prop="room.name" label="入住房间" align="center" />
    <el-table-column prop="appointment.startDate" label="入住日期" align="center" />
    <el-table-column prop="appointment.leaveDate" label="离开日期" align="center" />
    <el-table-column prop="appointment.price" label="单价" align="center" />
    <el-table-column prop="price" label="总价" align="center" />
    <el-table-column prop="status" label="状态" align="center" />
    <el-table-column label="操作">
      <template slot-scope="scope">
        <el-button v-if="scope.row.status === '未退房'" size="mini" type="primary" @click="toSave(scope.row)"><i class="el-icon-edit" />退房</el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-pagination
      style="margin-top: 20px"
      @current-change="handleCurrentChange"
      :total="totalItems"
      layout="total, prev, pager, next"
      :pageSize="10"
      :currentPage="queryParam.current"
  ></el-pagination>
  <el-dialog append-to-body :close-on-click-modal="false" :visible.sync="editDialogFlag" title="退房" width="600px">
    <el-form ref="saveForm" inline :model="saveForm" :rules="rules" size="small" label-width="120px">
      <el-form-item label="退房备注" prop="remark">
        <el-input size="small" v-model="saveForm.remark" style="width: 400px" />
      </el-form-item>
      <el-form-item label="物品是否损坏" prop="ifFine">
        <el-select v-model="saveForm.ifFine" filterable clearable style="width: 400px">
          <el-option key="是" label="是" value="是" />
          <el-option key="否" label="否" value="否" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="saveForm.ifFine === '是'" label="罚金" prop="fine">
        <el-input-number :precision="2" size="small" v-model="saveForm.fine" style="width: 400px" />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button type="text" @click="editDialogFlag = false">取消</el-button>
      <el-button :loading="editLoading" type="primary" @click="save">确认</el-button>
    </div>
  </el-dialog>
</div>
</template>

<script>
import {downloadFile} from "@/utils/download";
import user from "@/views/User.vue";
export default {
  computed: {
    user() {
      return user
    }
  },
  data() {
    return {
      tableData: [],
      totalItems: null,
      queryParam: {
        current: 1,
      },
      saveForm: {},
      appointmentList: [],
      roomList: [],
      editLoading: false,
      editDialogFlag: false,
      rules: {
        appointmentId: [
          { required: true, message: '预约记录不能为空', trigger: 'change' }
        ],
        roomId: [
          { required: true, message: '入住房间不能为空', trigger: 'change' }
        ],
        price: [
          { required: true, message: '金额不能为空', trigger: 'change' }
        ],
        status: [
          { required: true, message: '状态不能为空', trigger: 'change' }
        ],
        ifFine: [
          { required: true, message: '物品是否损坏不能为空', trigger: 'change' }
        ],
        fine: [
          { required: true, message: '罚金不能为空', trigger: 'change' }
        ],
        remark: [
          { required: true, message: '退房备注不能为空', trigger: 'change' }
        ],
      },
      loginer: {}
    }
  },

  created() {
    this.getList()
    this.$axios({
      url: '/api/loginer',
      method: 'get',
    }).then(res => {
      this.loginer = res.data.data || {}
    })
    this.$axios({
      url: '/api/appointment/query',
      method: 'post',
      data: {}
    }).then(res => {
      this.appointmentList = res.data.data
    })
    this.$axios({
      url: '/api/room/query',
      method: 'post',
      data: {}
    }).then(res => {
      this.roomList = res.data.data
    })
  },

  methods: {
    handleCurrentChange(page) {
      this.queryParam.current = page
      this.getList()
    },
    getList() {
      this.$axios({
        url: '/api/settlement/page',
        method: 'post',
        data: this.queryParam
      }).then(res => {
        this.tableData = res.data.data.records
        this.totalItems = res.data.data.total
      })
    },
    toSave(data) {
      this.saveForm = data
      this.editDialogFlag = true
      this.$nextTick(() => {
        this.$refs.saveForm.clearValidate()
      })
    },
    save() {
      this.$refs.saveForm.validate(res => {
        if (res) {
          this.$axios({
            url: '/api/settlement/return',
            method: 'post',
            data: this.saveForm
          }).then(res => {
            if (res.data.code === 0) {
              this.$message.success('退房成功');
              this.editDialogFlag = false
              this.getList()
            } else {
              this.$message.error(res.data.msg);
            }
          })
        }
      })
    },
    toDelete(row) {
      this.$confirm('确定删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$axios({
          url: '/api/settlement/delete?id=' + row.id,
          method: 'delete'
        }).then(res => {
          if (res.data.code === 0) {
            this.$message.success('删除成功');
            this.getList()
          } else {
            this.$message.error(res.data.msg);
          }
        })
      }).catch(e => {})
    },
    downloadAttach(url, name) {
      downloadFile(url, name)
    },
    handleExceed(files, fileList) {
      this.$message.error('最多只能上传一个文件');
    },
  }
}
</script>
<style scoped>
.avatar {
  display: inline-block;
  width: 200px;
  height: 200px;
  float: right;
}
</style>
