import { useState } from 'react'
import './modalPag.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../../hook/message/Success'
import { SearchOutlined } from '@mui/icons-material'

//disponibilidade, fk_funcionario

const ModalPermissao = ({setVisible, visible})=>{
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [user, setUser] = useState({})
  const [visibleSucess, setVisibleSucess] = useState(false)
  const [is_search, setIs_search] = useState(false)

const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})
const [message, setMessage] = useState('')


const cadastrarPermissoes = async(e)=>{
e.preventDefault()

const response = await api.get("/role")

if(response.data?.length <= 0){
  return setMensagem({
   type: "error",
   sms: "Não existe nenhuma permissão para adicionar"
  })
}
await api.post("/roleUsuario", {
  fk_usuario: user?.id, fk_role: response.data[0].id 
}).then(data=>{
  console.log(data.data)
  if(data.mensagem === "Unauthorization") return navigate("/login")

  if(data.data.mensagem === "error") 
    return setMensagem({type: "error", sms: "Erro ao conceder permissão"})

  if(data.data.mensagem === "success"){ 
    setMessage("Permissão concedida com sucesso!")
    return setVisibleSucess(true)
  }

}).catch(error=>setMensagem({type: "error", sms: "Erro ao conceder permissão"}))

}


const removerPermissoes = async(e)=>{
  e.preventDefault()
  
  
  if(user?.roleUsuario?.length < 0){
    return setMensagem({
     type: "error",
     sms: "O usuário não tem permissão para remover"
    })
  }
  await api.delete(`/roleUsuario/${user.roleUsuario[0].id}`).then(data=>{
    
    if(data.mensagem === "Unauthorization") return navigate("/login")
  
    if(data.data.mensagem === "error") 
      return setMensagem({type: "error", sms: "Erro ao conceder permissão"})
  
    if(data.data.mensagem === "success"){ 

      setMessage("Permissão removida com sucesso!")
      return setVisibleSucess(true)
    }
  
  }).catch(error=>setMensagem({type: "error", sms: "Erro ao conceder permissão"}))
  
  }

const searchUser = async(e)=>{
  e.preventDefault()
  await api.post("/search_user", {
    email
  }).then(data=>{

    
    if(data.mensagem === "Unauthorization") return navigate("/login")
    
      setUser(data.data)
      setIs_search(false)
      if (!data.data?.nome){

        setIs_search(true)
      }
  
  }).catch(error=>setMensagem({type: "error", sms: "erro ao criar motorista"}))
  }

return(
<div className='modalMotorista'>
{
 visibleSucess && <Success messagem={message} setVisible={setVisibleSucess}/>
}
<div className="overlayMotorista">
  <form onSubmit={e => searchUser(e)}>
    <div>
      <input type="text" onChange={(e)=> setEmail(e.target.value)}
      style={{
        border: "1px solid #ddd", height: "45px", width: "500px"
      }}
      placeholder='Digite o email do usuário' 
      />
      <button type="submit" style={{borderRadius: "0px 4px 4px 0px"}}><SearchOutlined/></button>
    </div>
  </form>
 <form  
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}
       
      {
        user?.nome &&
        <div>
          <h4 style={{color: "#000"}}>Nome do Usuário: {user?.nome} </h4>

          <span style={{color: "#000"}}>Sua permissão: {
          user?.roleUsuario[0]?.role?.nome ? 
          <span style={{color:"green"}}>{user?.roleUsuario[0]?.role?.nome}</span> 
          : <span style={{color: "red"}}>Sem Permissão</span>
          } </span>
        </div>

        
      }
      { 
        is_search && 
        <div>
          <h4 style={{color: "red"}}>Nenhum usuário Encotrado</h4>
        </div>
      }

      {
        user?.roleUsuario?.length > 0 &&
          <button 
          onClick={(e)=> removerPermissoes(e)}
          style={{background: "red", width: "200px"}}
          >
            Remover Permissão
          </button>
      }

   </form>
 <div style={{display: "flex", width: "100%", justifyContent: "space-between", marginTop: "10px"}}>
   {
    user?.roleUsuario?.length > 0 || !user?.nome ? 
      <span> </span> 
    : 
      <button onClick={(e)=> cadastrarPermissoes(e)} style={{background: "green"}}>
        Adicionar Permissão
      </button>
   }
   
   <button onClick={()=>setVisible(!visible)} style={{background: "gray"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default ModalPermissao
