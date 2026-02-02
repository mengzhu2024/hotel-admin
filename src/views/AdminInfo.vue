<template>
  <div>
    <el-form ref="saveForm" :model="saveForm" size="small" :rules="rules" label-width="120px">
      <el-form-item label="员工号" prop="empCode">
        <el-input size="small" v-model="saveForm.empCode" style="width: 400px" readonly/>
      </el-form-item>
      <el-form-item label="姓名" prop="name">
        <el-input size="small" v-model="saveForm.name" style="width: 400px" />
      </el-form-item>
      <el-form-item label="性别" prop="sex">
        <el-select v-model="saveForm.sex" filterable clearable style="width: 400px">
          <el-option key="男" label="男" value="男" />
          <el-option key="女" label="女" value="女" />
        </el-select>
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input size="small" v-model="saveForm.phone" style="width: 400px" />
      </el-form-item>
      <el-form-item label="身份证号" prop="idNumber">
        <el-input size="small" v-model="saveForm.idNumber" style="width: 400px" />
      </el-form-item>
      <el-form-item label="登录密码" prop="password">
        <el-input size="small" v-model="saveForm.password" style="width: 400px" />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button size="small" :loading="loading" type="primary" @click="save">修改</el-button>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      loading: false,
      saveForm: {
        name: null,
        sex: null,
        phone: null,
        password: null,
      },
      rules: {
        name: [
          { required: true, message: '姓名不能为空', trigger: 'change' }
        ],
        sex: [
          { required: true, message: '性别不能为空', trigger: 'change' }
        ],
        phone: [
          { required: true, message: '手机号不能为空', trigger: 'change' },
          {
            min: 11,
            max: 11,
            message: '手机号格式不正确',
            trigger: 'change'
          }
        ],
        idNumber: [
          { required: true, message: '身份证号不能为空', trigger: 'change' },
          {
            min: 18,
            max: 18,
            message: '身份证号格式不正确',
            trigger: 'change'
          }
        ],
        password: [
          { required: true, message: '登录密码不能为空', trigger: 'change' }
        ],
      }
    }
  },

  created() {
    this.$axios({
      url: '/api/loginer',
      method: 'get',
    }).then(res => {
      this.saveForm = res.data.data || {}
    })
  },

  methods: {
    save() {
      this.$refs.saveForm.validate(res => {
        if (res) {
          this.$axios({
            url: '/api/employee/update',
            method: 'post',
            data: this.saveForm
          }).then(res => {
            this.$message({
              message: '保存成功',
              type: 'success'
            });
          })
        }
      })
    }
  }
}
</script>
