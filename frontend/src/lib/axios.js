import Axios from 'axios'

const axios = Axios.create({
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    'Accept': 'application/json'
  },
  withCredentials: true,
  withXSRFToken: true
})

// Request interceptor to add bearer token
axios.interceptors.request.use(config => {
  const token = sessionStorage.getItem('school_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default axios
