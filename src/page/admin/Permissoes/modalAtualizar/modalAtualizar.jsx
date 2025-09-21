import { useEffect, useState } from 'react'
import './modalAtualizar.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'

// disponibilidade, fk_funcionario

const ModalAtualizar = ({setVisible, visible, id})=>{
const [disponibilidade, setDisponibilidade] = useState("")
const [fk_funcionario, setFk_funcionario] = useState("")
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

// criar uma funcao para pegar os dados existente
const pegarMotorista = async ()=>{
  await api.get(`/motorista/${id}`).then(data=>{
    if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
      setDisponibilidade(data.data.disponibilidade)
    console.log(data.data)
  })
}

useEffect(()=>{
  pegarMotorista()
}, [id])

const atualizarMotorista = async(e)=>{
e.preventDefault()
if (!disponibilidade || !fk_funcionario) 
  return alert("Todos os campos são obrigatórios!")

await api.put(`/motorista/${id}`, {
 disponibilidade, fk_funcionario
}).then(data=>{

if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")

if(data.data.mensagem === "success") {
  setDisponibilidade("")
  
  return setVisibleSucess(true)
}

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar Motorista"}))
}

return(
<div className='modalMotorista'>
{
 visibleSucess && <Success messagem={"Motorista Atualizado com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlayMotorista">
 <form onSubmit={(e)=>atualizarMotorista(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}
        

<FormControl>
          <FormLabel htmlFor="disponibilidade"> Disponibilidade</FormLabel>
          <Select onChange={(e)=>setDisponibilidade(e.target.value)} label="Disponibilidade" 
          value={disponibilidade}
          style={{display: "flex", flexDirection: "column"}}>
            <MenuItem value={"Disponivel"}>Disponivel</MenuItem>
            <MenuItem value={"Ocupado"}>Ocupado</MenuItem>
          </Select>
      </FormControl>
   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> atualizarMotorista(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default ModalAtualizar
