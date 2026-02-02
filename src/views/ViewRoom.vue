<template>
<div>
  <el-form :inline="true" :model="queryParam">
    <el-form-item label="房间号">
      <el-input size="small" v-model="queryParam.name" width="370px" />
    </el-form-item>
    <el-form-item label="房间类型">
      <el-select size="small" v-model="queryParam.typeId" filterable clearable width="370px">
        <el-option v-for="item in roomTypeList" :key="item.id" :label="item.name" :value="item.id" />
      </el-select>
    </el-form-item>
    <el-form-item>
      <el-button size="small" type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
    </el-form-item>
  </el-form>
  <el-table :data="tableData" border style="width: 100%">
    <el-table-column prop="name" label="房间号" align="center" />
    <el-table-column prop="type.name" label="房间类型" align="center" />
    <el-table-column prop="limitNum" label="可住人数" align="center" />
    <el-table-column label="照片" align="center">
      <template slot-scope="scope">
        <img :src="'http://localhost:8080/api/files/' + scope.row.imgUrl" style="width: 50px; height: 50px;"/>
      </template>
    </el-table-column>
    <el-table-column prop="status" label="客房状态" align="center" />
    <el-table-column prop="createTime" label="创建时间" align="center" />
    <el-table-column prop="floor" label="客房楼层" align="center" />
    <el-table-column prop="installation" label="客房设施" align="center" />
    <el-table-column prop="price" label="客房价格" align="center" />
    <el-table-column label="操作" width="300px">
      <template slot-scope="scope">
        <el-button size="mini" type="primary" @click="toSave(scope.row)"><i class="el-icon-edit" />打扫</el-button>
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
  <el-dialog append-to-body :close-on-click-modal="false" :visible.sync="editDialogFlag" title="编辑客房" width="600px">
    <el-form ref="saveForm" inline :model="saveForm" :rules="rules" size="small" label-width="120px">
      <el-form-item label="房间号" prop="name">
        <el-input size="small" v-model="saveForm.name" style="width: 400px" />
      </el-form-item>
      <el-form-item label="房间类型" prop="typeId">
        <el-select v-model="saveForm.typeId" filterable clearable style="width: 400px">
          <el-option v-for="item in roomTypeList" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="可住人数" prop="limitNum">
        <el-input-number size="small" v-model="saveForm.limitNum" style="width: 400px" />
      </el-form-item>
      <el-form-item label="照片" prop="imgUrl">
        <el-upload
            style="width: 400px"
            class="avatar-uploader"
            action="http://localhost:8080/api/file/upload"
            :show-file-list="false"
            :on-success="imgSuccess"
        >
          <img v-if="saveForm.imgUrl" :src="'http://localhost:8080/api/files/' + saveForm.imgUrl" class="avatar"/>
          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
        </el-upload>
      </el-form-item>
      <el-form-item label="客房楼层" prop="floor">
        <el-input size="small" v-model="saveForm.floor" style="width: 400px" />
      </el-form-item>
      <el-form-item label="客房设施" prop="installation">
        <el-input size="small" v-model="saveForm.installation" style="width: 400px" />
      </el-form-item>
      <el-form-item label="客房价格" prop="price">
        <el-input-number :precision="2" size="small" v-model="saveForm.price" style="width: 400px" />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button type="text" @click="editDialogFlag = false">取消</el-button>
      <el-button :loading="editLoading" type="primary" @click="save">确认</el-button>
    </div>
  </el-dialog>

  <el-dialog append-to-body :close-on-click-modal="false" :visible.sync="editDialogFlag2" title="安排打扫" width="600px">
    <el-form ref="saveForm" inline :model="saveForm" :rules="rules" size="small" label-width="120px">
      <el-form-item label="打扫人员" prop="empId">
        <el-select v-model="saveForm.empId" filterable clearable style="width: 400px">
          <el-option v-for="item in employeeList" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button type="text" @click="editDialogFlag = false">取消</el-button>
      <el-button :loading="editLoading" type="primary" @click="save2">确认</el-button>
    </div>
  </el-dialog>
</div>
</template>

<script>
import {downloadFile} from "@/utils/download";
export default {
  data() {
    return {
      tableData: [],
      employeeList: [],
      totalItems: null,
      queryParam: {
        current: 1,
      },
      saveForm: {},
      roomTypeList: [],
      editLoading: false,
      editDialogFlag: false,
      editDialogFlag2: false,
      rules: {
        name: [
          { required: true, message: '房间号不能为空', trigger: 'change' }
        ],
        typeId: [
          { required: true, message: '房间类型不能为空', trigger: 'change' }
        ],
        limitNum: [
          { required: true, message: '可住人数不能为空', trigger: 'change' }
        ],
        imgUrl: [
          { required: true, message: '照片不能为空', trigger: 'change' }
        ],
        status: [
          { required: true, message: '客房状态不能为空', trigger: 'change' }
        ],
        floor: [
          { required: true, message: '客房楼层不能为空', trigger: 'change' }
        ],
        installation: [
          { required: true, message: '客房设施不能为空', trigger: 'change' }
        ],
        price: [
          { required: true, message: '客房价格不能为空', trigger: 'change' }
        ],
        empId: [
          { required: true, message: '打扫人员不能为空', trigger: 'change' }
        ],
      },
      loginer: {}
    }
  },

  created() {
    this.$axios({
      url: '/api/loginer',
      method: 'get',
    }).then(res => {
      this.loginer = res.data.data || {}
      this.getList()
    })
    this.$axios({
      url: '/api/room-type/query',
      method: 'post',
      data: {}
    }).then(res => {
      this.roomTypeList = res.data.data
    })
    this.$axios({
      url: '/api/employee/query',
      method: 'post',
      data: {role: '后勤人员'}
    }).then(res => {
      this.employeeList = res.data.data
    })
  },

  methods: {
    handleCurrentChange(page) {
      this.queryParam.current = page
      this.getList()
    },
    getList() {
      this.queryParam.status = '打扫中'
      this.queryParam.empId = this.loginer.id
      this.$axios({
        url: '/api/room/page',
        method: 'post',
        data: this.queryParam
      }).then(res => {
        this.tableData = res.data.data.records
        this.totalItems = res.data.data.total
      })
    },
    toSave(data) {
      this.$axios({
        url:'/api/room/clean',
        method: 'post',
        data: {id: data.id, empId: data.empId}
      }).then(res => {
        if (res.data.code === 0) {
          this.$message.success('打扫成功');
          this.editDialogFlag = false
          this.getList()
        } else {
          this.$message.error(res.data.msg);
        }
      })
    },
    toSave2(data) {
      this.saveForm = data
      this.editDialogFlag2 = true
      this.$nextTick(() => {
        this.$refs.saveForm.clearValidate()
      })
    },
    save() {
      this.$refs.saveForm.validate(res => {
        if (res) {
          this.$axios({
            url: this.saveForm.id ? '/api/room/update': '/api/room/add',
            method: 'post',
            data: this.saveForm
          }).then(res => {
            if (res.data.code === 0) {
              this.$message.success('保存成功');
              this.editDialogFlag = false
              this.getList()
            } else {
              this.$message.error(res.data.msg);
            }
          })
        }
      })
    },
    save2() {
      this.$refs.saveForm.validate(res => {
        if (res) {
          this.saveForm.status = '打扫中'
          this.$axios({
            url: '/api/room/update',
            method: 'post',
            data: this.saveForm
          }).then(res => {
            if (res.data.code === 0) {
              this.$message.success('保存成功');
              this.editDialogFlag2 = false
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
          url: '/api/room/delete?id=' + row.id,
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
    imgSuccess(res, file) {
      this.$set(this.saveForm, 'imgUrl', res.data)
      this.saveForm.imgName = file.name
    },
    imgRemove(res, file) {
      this.saveForm.imgUrl = null
      this.saveForm.imgName = null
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
