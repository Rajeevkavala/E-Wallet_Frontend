import apiClient from './axios-instance'
import { API_ENDPOINTS } from './endpoints'
import type {
  ApiResponse,
  User,
  UserRegistrationRequest,
  LoginRequest,
} from '@/types/api.types'

export const userApi = {
  register: async (data: UserRegistrationRequest): Promise<ApiResponse<User>> => {
    const response = await apiClient.post<ApiResponse<User>>(
      API_ENDPOINTS.REGISTER,
      data
    )
    return response.data
  },

  login: async (data: LoginRequest): Promise<ApiResponse<User>> => {
    const response = await apiClient.post<ApiResponse<User>>(
      API_ENDPOINTS.LOGIN,
      data
    )
    return response.data
  },

  getProfile: async (upiId: string): Promise<ApiResponse<User>> => {
    const response = await apiClient.get<ApiResponse<User>>(
      API_ENDPOINTS.PROFILE(upiId)
    )
    return response.data
  },
}
