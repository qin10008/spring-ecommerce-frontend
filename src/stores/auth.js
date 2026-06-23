import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)

  const isLoggedIn = computed(() => !!token.value && !!user.value)

  const login = async (username, password) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/username/${username}`)
      const userData = response.data
      if (userData.password === password) {
        user.value = userData
        token.value = `token_${userData.id}_${Date.now()}`
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(userData))
        return { success: true }
      }
      return { success: false, message: 'Invalid password' }
    } catch (error) {
      return { success: false, message: 'User not found' }
    }
  }

  const register = async (userData) => {
    try {
      await axios.post(`${API_BASE_URL}/users`, userData)
      return { success: true, message: 'Registration successful' }
    } catch (error) {
      return { success: false, message: 'Registration failed' }
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  const loadUserFromStorage = () => {
    const storedUser = localStorage.getItem('user')
    if (storedUser && token.value) {
      user.value = JSON.parse(storedUser)
    }
  }

  loadUserFromStorage()

  return { user, token, isLoggedIn, login, register, logout }
})
