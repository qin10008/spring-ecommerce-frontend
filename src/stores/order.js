import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

export const useOrderStore = defineStore('order', () => {
  const orders = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchOrders = async (userId) => {
    loading.value = true
    try {
      const response = await axios.get(`${API_BASE_URL}/orders/user/${userId}`)
      orders.value = response.data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const fetchOrderById = async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/orders/${id}`)
      return response.data
    } catch (err) {
      return null
    }
  }

  const createOrder = async (orderData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/orders`, orderData)
      return { success: true, data: response.data }
    } catch (err) {
      return { success: false, message: err.message }
    }
  }

  const updateOrder = async (id, orderData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/orders/${id}`, orderData)
      return { success: true, data: response.data }
    } catch (err) {
      return { success: false, message: err.message }
    }
  }

  return { orders, loading, error, fetchOrders, fetchOrderById, createOrder, updateOrder }
})
