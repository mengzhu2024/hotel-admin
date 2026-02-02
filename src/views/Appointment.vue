<template>
<div>
  <el-form :inline="true" :model="queryParam">
    <el-form-item label="预约客房">
      <el-input size="small" v-model="queryParam.roomName" width="370px" />
    </el-form-item>
    <el-form-item label="预约用户">
      <el-input size="small" v-model="queryParam.userName" width="370px" />
    </el-form-item>
    <el-form-item label="状态">
      <el-select size="small" v-model="queryParam.status" filterable clearable width="370px">
        <el-option key="已预约" label="已预约" value="已预约" />
        <el-option key="已取消" label="已取消" value="已取消" />
        <el-option key="已入住" label="已入住" value="已入住" />
        <el-option key="已退房" label="已退房" value="已退房" />
        </el-select>
    </el-form-item>
    <el-form-item>
      <el-button size="small" type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
    </el-form-item>
  </el-form>
  <el-table :data="tableData" border style="width: 100%">
    <el-table-column prop="room.name" label="预约客房" align="center" />
    <el-table-column prop="user.name" label="预约用户" align="center" />
    <el-table-column prop="startDate" label="入住日期" align="center" />
    <el-table-column prop="leaveDate" label="离开日期" align="center" />
    <el-table-column prop="price" label="单价" align="center" />
    <el-table-column label="入住天数" align="center">
      <template slot-scope="scope">
        {{scope.row.days.split(',').filter(e => e).length}}
      </template>
    </el-table-column>
    <el-table-column label="总价" align="center">
      <template slot-scope="scope">
        {{scope.row.days.split(',').filter(e => e).length * parseFloat(scope.row.price)}}
      </template>
    </el-table-column>
    <el-table-column prop="status" label="状态" align="center" />
    <el-table-column prop="createTime" label="预约时间" align="center" width="160px" />
    <el-table-column label="操作">
      <template slot-scope="scope">
        <el-button v-if="scope.row.status === '已预约'" size="mini" type="success" @click="toSave3(scope.row)"><i class="el-icon-edit" />办理入住</el-button>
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
  <el-dialog append-to-body :close-on-click-modal="false" :visible.sync="editDialogFlag" title="编辑预订信息" width="600px">
    <el-form ref="saveForm" inline :model="saveForm" :rules="rules" size="small" label-width="120px">
      <el-form-item label="预约用户" prop="userId">
        <el-select v-model="saveForm.userId" filterable clearable style="width: 400px">
          <el-option v-for="item in userList" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="选择日期" prop="daterange">
        <el-date-picker type="daterange" size="small" format="yyyy-MM-dd" value-format="yyyy-MM-dd"
                        @change="dateChange"
                        range-separator="至"
                        start-placeholder="入住日期"
                        end-placeholder="离开日期"
                        v-model="saveForm.daterange" style="width: 400px"
                        :picker-options="pickerOptions"/>
      </el-form-item>
      <el-form-item label="预约客房" prop="roomId">
        <el-select v-model="saveForm.roomId" filterable clearable style="width: 400px" @change="roomChange">
          <el-option v-for="item in roomList" :key="item.id" :label="item.name + '('+item.type.name+ ',价格：￥' + item.price +')'" :value="item.id" />
        </el-select>
      </el-form-item>
      <div v-if="days && saveForm.roomId">
        共{{dayNum}}天，合计：
        <span style="color: red">￥{{parseFloat(this.selectRoom.price) * dayNum}}元</span>
      </div>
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
export default {
  data() {
    return {
      tableData: [],
      totalItems: null,
      queryParam: {
        current: 1,
      },
      saveForm: {},
      roomList: [],
      userList: [],
      editLoading: false,
      editDialogFlag: false,
      days:null,
      dayNum: null,
      pickerOptions: {
        onPick: ({ maxDate, minDate }) => {
          if (minDate && !maxDate) {
            this.timeOptionRange = minDate;
          }
          if (maxDate) {
            this.timeOptionRange = null;
          }
        },
        disabledDate: time => {
          // 获取选中时间
          let timeOptionRange = this.timeOptionRange;
          let dayRange = 1 * 24 * 60 * 60 * 1000;
          let today = new Date()
          today.setHours(0)
          today.setMinutes(0)
          today.setSeconds(0)
          today.setMilliseconds(0)
          if (timeOptionRange) {
            return time.getTime() === timeOptionRange.getTime()
                || time.getTime() === timeOptionRange.getTime() - dayRange || time < today;
          } else {
            return time < today
          }
        },
      },
      selectRoom: {},
      editDialogFlag2: false,
      rules: {
        roomId: [
          { required: true, message: '预约客房不能为空', trigger: 'change' }
        ],
        userId: [
          { required: true, message: '预约用户不能为空', trigger: 'change' }
        ],
        daterange: [
          { required: true, message: '日期不能为空', trigger: 'change' }
        ],
        leaveDate: [
          { required: true, message: '离开日期不能为空', trigger: 'change' }
        ],
        price: [
          { required: true, message: '单价不能为空', trigger: 'change' }
        ],
        days: [
          { required: true, message: '日期不能为空', trigger: 'change' }
        ],
        status: [
          { required: true, message: '审核结果不能为空', trigger: 'change' }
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
      url: '/api/user/query',
      method: 'post',
      data: {}
    }).then(res => {
      this.userList = res.data.data
    })
  },

  methods: {
    roomChange(val) {
      this.selectRoom = this.roomList.filter(e => e.id === val)[0]
    },
    dateChange() {
      if (this.saveForm.daterange) {
        this.$axios({
          url: 'api/appointment/days?start=' + this.saveForm.daterange[0] + '&end=' + this.saveForm.daterange[1],
          method: 'get',
        }).then(res => {
          this.days = res.data.data || {}
          this.dayNum = this.days.split(',').filter(e => e).length
          if (this.dayNum > 30) {
            this.$message.error('不能超过30天,请重新选择');
            this.saveForm.daterange = null
            this.days = null
            this.dayNum = null
            this.roomList = []
            this.saveForm.roomId = null
          } else {
            this.$axios({
              url: '/api/room/page',
              method: 'post',
              data: {startDate: this.saveForm.daterange[0], leaveDate: this.saveForm.daterange[1], status:'已打扫'}
            }).then(res => {
              this.roomList = res.data.data.records
            })
          }
        })
      } else {
        this.days = null
        this.dayNum = null
        this.roomList = []
        this.saveForm.roomId = null
      }
    },
    handleCurrentChange(page) {
      this.queryParam.current = page
      this.getList()
    },
    getList() {
      this.$axios({
        url: '/api/appointment/page',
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
    toSave2(data) {
      this.saveForm = JSON.parse(JSON.stringify(data))
      this.saveForm.status = null
      this.editDialogFlag2 = true
      this.$nextTick(() => {
        this.$refs.saveForm.clearValidate()
      })
    },
    toSave3(data) {
      this.$axios({
        url: '/api/settlement/add',
        method: 'post',
        data: {appointmentId: data.id, roomId: data.roomId, price: data.days.split(',').filter(e => e).length * parseFloat(data.price),
          deposit: (data.room.type.depositRate * parseFloat(data.price) / 100.0).toFixed(2)}
      }).then(res => {
        if (res.data.code === 0) {
          this.$message.success('办理入住成功');
          this.editDialogFlag = false
          this.getList()
        } else {
          this.$message.error(res.data.msg);
        }
      })
    },
    save() {
      this.$refs.saveForm.validate(res => {
        if (res) {
          this.saveForm.days = this.days
          this.saveForm.price = this.selectRoom.price
          this.saveForm.startDate = this.saveForm.daterange[0]
          this.saveForm.leaveDate = this.saveForm.daterange[1]
          this.saveForm.status = '已入住'
          this.$axios({
            url: this.saveForm.id ? '/api/appointment/update': '/api/appointment/add',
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
          this.$axios({
            url: '/api/appointment/update',
            method: 'post',
            data: this.saveForm
          }).then(res => {
            if (res.data.code === 0) {
              this.$message.success('审核成功');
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
          url: '/api/appointment/delete?id=' + row.id,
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
