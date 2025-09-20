import axios from 'axios'
const API = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api', timeout:20000 })
export default API
