import axios from 'axios'
const url = "http://localhost:4444"

export const api = axios.create({
baseURL: url,
headers: {
"Content-Type": "application/json"
}
})

api.interceptors.request.use(async(confing)=>{
const token = localStorage.getItem("token")

if(token){
confing.headers.Authorization = `Bearer ${token}`
}
return confing
})

export const userAutheticate = () =>{
if(localStorage.getItem("token")) return true
return false
}