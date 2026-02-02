<template>
  <div>
    <el-form ref="saveForm" :model="saveForm" size="small" :rules="rules" label-width="120px">
      <el-form-item label="联系人" prop="name">
        <el-input size="small" v-model="saveForm.name" style="width: 400px" />
      </el-form-item>
      <el-form-item label="联系电话" prop="phone">
        <el-input size="small" v-model="saveForm.phone" style="width: 400px" />
      </el-form-item>
      <el-form-item label="联系地址" prop="address">
        <el-input size="small" v-model="saveForm.address" style="width: 400px" />
      </el-form-item>
      <el-form-item label="图片" prop="imgUrl">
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
          { required: true, message: '联系人不能为空', trigger: 'change' }
        ],
        phone: [
          { required: true, message: '联系电话不能为空', trigger: 'change' }
        ],
        address: [
          { required: true, message: '联系地址不能为空', trigger: 'change' }
        ],
        imgUrl: [
          { required: true, message: '图片不能为空', trigger: 'change' }
        ],
      }
    }
  },

  created() {
    this.$axios({
      url: '/api/hotel-info/query',
      method: 'post',
      data:{}
    }).then(res => {
      this.saveForm = res.data.data[0]
    })
  },

  methods: {
    imgSuccess(res, file) {
      this.$set(this.saveForm, 'imgUrl', res.data)
      this.saveForm.imgName = file.name
    },
    save() {
      this.$refs.saveForm.validate(res => {
        if (res) {
          this.$axios({
            url: '/api/hotel-info/update',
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
<style scoped>
.avatar {
  display: inline-block;
  width: 200px;
  height: 200px;
  float: right;
}
</style>
