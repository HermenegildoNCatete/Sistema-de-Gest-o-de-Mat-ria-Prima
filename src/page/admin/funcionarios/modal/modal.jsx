import { useState } from 'react'
import './modalFun.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'

const Modal = ({setVisible, visible})=>{
const [nome, setNome] = useState("")
const [funcao, setFuncao] = useState("")
const [turno, setTurno] = useState("")
const [contacto, setContacto] = useState("")
const [status, setStatus] = useState("")
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

const cadastrarFuncionario = async(e)=>{
e.preventDefault()

await api.post("/funcionario", {
nome, funcao, turno, contacto, status
}).then(data=>{

if(data.mensagem === "Unauthorization") return navigate("/login")

if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "Erro ao criar Funcionario"})

if(data.data.mensagem === "success") return setVisibleSucess(true)

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar Funcionario"}))
}

return(
<div className='modalFun'>
{
 visibleSucess && <Success messagem={"Funcionario Criado/a com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlayFun">
 <form onSubmit={(e)=>cadastrarFuncionario(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

      <TextField className="input" required label="Nome" 
      value={nome}onChange={(e)=>setNome(e.target.value)}/>
      <TextField className="input" required label="Função do funcionário" 
      value={funcao}onChange={(e)=>setFuncao(e.target.value)}/>
      <TextField className="input" required label="Contacto" type="number" 
      value={contacto}onChange={(e)=>setContacto(e.target.value)}/>
       
       <FormControl >
                 <FormLabel htmlFor="Turno">Turno</FormLabel>
                 <Select onChange={(e)=>setTurno(e.target.value)} label="Turno" value={status}>
                   <MenuItem value={"Manhã"}>Manhã</MenuItem>
                   <MenuItem value={"Tarde"}>Tarde</MenuItem>
                 </Select>
               </FormControl>

        <FormControl >
          <FormLabel htmlFor="Status">Status</FormLabel>
          <Select onChange={(e)=>setStatus(e.target.value)} label="Status">
            <MenuItem value={"Ativo"}>Ativo</MenuItem>
            <MenuItem value={"Pendente"}>Pendente</MenuItem>
            <MenuItem value={"Cancelado"}>Cancelado</MenuItem>
          </Select>
        </FormControl>
   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> cadastrarFuncionario(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default Modal
