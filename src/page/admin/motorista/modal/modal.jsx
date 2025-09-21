import { useEffect, useState } from 'react'
import './modalPag.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'

//disponibilidade, fk_funcionario

const Modal = ({setVisible, visible})=>{
const [disponibilidade, setDisponibilidade] = useState("")
const [fk_funcionario, setFk_funcionario] = useState("")
const [funcionarios, setFuncionarios] = useState([])
const [funcionario, setFuncionario] = useState('')
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

const cadastrarMotorista = async(e)=>{
e.preventDefault()
await api.post("/motorista", {
  disponibilidade, fk_funcionario
}).then(data=>{
  console.log(data.data)

if(data.mensagem === "Unauthorization") return navigate("/login")

if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "Erro ao criar Motorista"})

if(data.data.mensagem === "success") return setVisibleSucess(true)

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar motorista"}))
}

const pegarFuncionario = async()=>{

  await api.get("/funcionario").then(data=>{
  
    if(data.mensagem === "Unauthorization") return navigate("/login")
    setFuncionarios(data.data)
  console.log(data.data)
  }).catch(error=>console.log(error))
}
  
useEffect(()=>{
  pegarFuncionario()
},[])

return(
<div className='modalMotorista'>
{
 visibleSucess && <Success messagem={"Motorista Criado com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlayMotorista">
 <form onSubmit={(e)=>cadastrarMotorista(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}
       
      <FormControl>
          <FormLabel htmlFor="funcionario"> Funcionário</FormLabel>
          <Select onChange={(e)=>setFk_funcionario(e.target.value)} label="Funcionário" 
          >
            {
              funcionarios.map(f =>(
                <MenuItem value={f.id}>{f.nome}</MenuItem>
              ))
            }
            
          </Select>
      </FormControl>

      <FormControl>
          <FormLabel htmlFor="disponibilidade"> Disponibilidade</FormLabel>
          <Select onChange={(e)=>setDisponibilidade(e.target.value)} label="Disponibilidade" 
          style={{display: "flex", flexDirection: "column"}}>
            <MenuItem value={"Disponivel"}>Disponivel</MenuItem>
            <MenuItem value={"Ocupado"}>Ocupado</MenuItem>
          </Select>
      </FormControl>

   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> cadastrarMotorista(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default Modal
