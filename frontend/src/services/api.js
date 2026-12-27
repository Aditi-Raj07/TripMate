import axios from 'axios'

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 300000, // agent pipeline can take a couple of minutes
})

export async function checkHealth() {
  const { data } = await api.get('/health')
  return data
}
