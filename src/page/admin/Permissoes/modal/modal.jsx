import { useState } from 'react'
import './modalPag.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'

//disponibilidade, fk_funcionario

const Modal = ({setVisible, visible})=>{
const [nome, setNome] = useState("")
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

const cadastrarPermissoes = async(e)=>{
e.preventDefault()
await api.post("/role", {
  nome
}).then(data=>{
  const erroUnique = JSON.stringify(data.data.mensagem)
  if(erroUnique )
    return setMensagem({type: "error", sms: "Admin já Cadastrado"})

if(data.mensagem === "Unauthorization") return navigate("/login")

if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "Erro ao criar Motorista"})

if(data.data.mensagem === "success") return setVisibleSucess(true)

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar motorista"}))
}

return(
<div className='modalMotorista'>
{
 visibleSucess && <Success messagem={"Motorista Criado com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlayMotorista">
 <form onSubmit={(e)=>cadastrarPermissoes(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}
       
      <FormControl>
          <FormLabel htmlFor="nome"> Administrador</FormLabel>
          <Select onChange={(e)=>setNome(e.target.value)} label="Disponibilidade" 
          style={{display: "flex", flexDirection: "column"}}>
            <MenuItem value={"admin"}>Adiministrador</MenuItem>
          </Select>
      </FormControl>

   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> cadastrarPermissoes(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default Modal
