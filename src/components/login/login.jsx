// import { TextField } from '@mui/material'
// import {api} from '../../config/auth'
// import { useState } from 'react'
// import {useNavigate} from 'react-router-dom'
// import "./login.css"
// const Login = ()=>{

// const [email, setEmail] = useState("")
// const [senha, setSenha] = useState("")
// const [mensagem, setMensagem] = useState("")
// const navigate = useNavigate()

// const logar = async(e)=>{
//   e.preventDefault()

// if(!senha || !email) return setMensagem("Campo Vazio")
//   await api.post("/login", {
// passaword:senha,
// email
// }).then(data=>{
//   try { 
//     if(data.data === "Email ou Palavra Passe invalido") return setMensagem("Senha ou Email invalido!")
      
//       console.log(data.data)
//       localStorage.setItem("token", data.data.token)
//       sessionStorage.setItem("i$$$d-auth",data.data.user.id)
//   navigate("/")
// } catch (error) {      
//   console.log(error)                                                                                             
// }
// })
// }
// return(
// <div className='login1'>
//   <div className='loginBody'>
// <form style={{background: "transparent"}} onSubmit={logar}>

// <TextField label='Email' onChange={e=>setEmail(e.target.value)} required/>
// <TextField label='Senha' onChange={e=>setSenha(e.target.value)} required/>
// <p>{mensagem}</p>

// <button type='submit'>
//   Entrar
// </button>
// <a className='criarConta' href="/Cadastro">Nao tenho conta</a>
// <a href="#">Esqueci minha palavra passe</a>
// </form>
// </div>
// </div>
// )
// }
// export default Login

import { TextField } from '@mui/material'
import { api } from '../../config/auth'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "./login.css"

const Login = () => {
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [mensagem, setMensagem] = useState("")
  const navigate = useNavigate()

  const logar = async(e) => {
    e.preventDefault()
    
    if(!senha || !email) return setMensagem("Campo Vazio")
    
    await api.post("/login", { 
      passaword: senha, 
      email 
    }).then(data => {
      try {
        if(data.data === "Email ou Palavra Passe invalido") 
          return setMensagem("Senha ou Email invalido!")
    
        localStorage.setItem("token", data.data.token)
        sessionStorage.setItem("i$$$d-auth", data.data.user.id)

      if (data.data?.user?.roleUsuario[0]?.role?.nome === "admin") return navigate("/admin")
        navigate("/")
      } catch (error) {
        console.log(error)
      }
    })
  }

  return(
    <div className='login-container'>
      <div className='login-sidebar'>
        <div className='logo-content'>
          <h2>Login</h2>
          <p>SOLUÇÕES SUSTENTAVEIS PARA UM FUTURO MAIS VERDE</p>
          <div className='logotip.png'>
            <img src="/ecoEsf.JPG" className="logo" />
          </div>
        </div>
      </div>
      
      <div className='login-form-container'>
        <div className='close-button'>×</div>
        <div className='login-form-content'>
          <form onSubmit={logar}>
            <div className="form-title">LOGIN</div>
            
            <div className="form-field">
              <label>EMAIL</label>
              <TextField 
                fullWidth
                variant="outlined"
                size="small"
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="form-field">
              <label>SENHA</label>
              <TextField 
                fullWidth
                type="password"
                variant="outlined"
                size="small"
                onChange={e => setSenha(e.target.value)}
                required
              />
            </div>
            
            {mensagem && <p className="error-message">{mensagem}</p>}
            
            <button type='submit' className="login-button">
              ENTRAR
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login;