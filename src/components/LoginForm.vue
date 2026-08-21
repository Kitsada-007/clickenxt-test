<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { isValidEmail, login } from '@/services/auth'

const router = useRouter()

const form = reactive({ email: '', password: '' })
const touched = reactive({ email: false, password: false })
const serverError = ref<string>('')

const emailError = computed<string>(() => {
  if (!form.email.trim()) return 'กรุณากรอกอีเมล'
  if (!isValidEmail(form.email)) return 'รูปแบบอีเมลไม่ถูกต้อง (ตัวอย่าง: email@gmail.com)'
  return ''
})

const passwordError = computed<string>(() => {
  if (!form.password) return 'กรุณากรอกรหัสผ่าน'
  if (form.password.length < 6) return 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร'
  return ''
})

const isValid = computed<boolean>(() => !emailError.value && !passwordError.value)

function onSubmit(): void {
  touched.email = true
  touched.password = true
  serverError.value = ''

  if (!isValid.value) return

  const result = login(form.email, form.password)
  if (!result.success) {
    serverError.value = result.message
    return
  }

  router.push({ name: 'deposit-withdraw' })
}
</script>

<template>
  <div class="card shadow-sm border bg-white">
    <div class="card-body p-4 p-md-5">
      <form novalidate @submit.prevent="onSubmit">
        <div class="mb-3">
          <label for="email" class="form-label fw-semibold">
            Email / Username <span class="text-danger">*</span>
          </label>
          <input
            id="email"
            v-model.trim="form.email"
            type="email"
            class="form-control form-control-lg"
            :class="{ 'is-invalid': touched.email && emailError }"
            placeholder="Email"
            autocomplete="username"
            @blur="touched.email = true"
          />
          <div v-if="touched.email && emailError" class="invalid-feedback d-block">
            {{ emailError }}
          </div>
        </div>

        <div class="mb-4">
          <label for="password" class="form-label fw-semibold">
            Password <span class="text-danger">*</span>
          </label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            class="form-control form-control-lg"
            :class="{ 'is-invalid': touched.password && passwordError }"
            placeholder="Password"
            autocomplete="current-password"
            @blur="touched.password = true"
          />
          <div v-if="touched.password && passwordError" class="invalid-feedback d-block">
            {{ passwordError }}
          </div>
        </div>

        <div v-if="serverError" class="alert alert-danger py-2 mb-3">{{ serverError }}</div>

        <button type="submit" class="btn btn-dark btn-lg w-100 fw-semibold">
          Login
        </button>
      </form>
    </div>
  </div>
</template>
