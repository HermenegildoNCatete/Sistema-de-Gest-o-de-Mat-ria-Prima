import { useEffect, useState } from 'react'
import './modalAtualizar.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'

// Trazer os dados que preciso nome, turno, contacto, status
const ModalAtualizar = ({setVisible, visible, id})=>{
const [nome, setNome] = useState("")
const [funcao, setFuncao] = useState("")
const [turno, setTurno] = useState("")
const [contacto, setContacto] = useState("")
const [status, setStatus] = useState("")
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

const [funcionario, setFuncionario] = useState({}) // como um objeto ({})

// criar uma funcao para pegar os dados existente
const pegarFuncionario = async ()=>{
  await api.get(`/funcionario/${id}`).then(data=>{
    if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
      setNome(data.data.nome)
      setFuncao(data.data.funcao)
      setTurno(data.data.turno)
      setContacto(data.data.contacto)
      setFuncionario(data.data)
      setStatus(data.data.status)
      console.log(data.data)
  })
}

useEffect(()=>{
  pegarFuncionario()
}, [id])

const atualizarFuncionario = async(e)=>{
e.preventDefault()

if (!nome || !status || !turno || !funcao || !contacto) 
  return alert("Todos os campos são obrigatórios!")

await api.put(`/funcionario/${id}`, {
nome, funcao, turno, contacto, status
}).then(data=>{

if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
console.log(data.data)
if(data.data.mensagem === "success") {
  setNome("")
  setTurno("")
  setFuncao("")
  setStatus("")
  setContacto("")
  return setVisibleSucess(true)
}

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar Funcionario"}))
}

return(
<div className='modalFunc'>
{
 visibleSucess && <Success messagem={"Funcionario Atualizado com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlayFunc">
 <form onSubmit={(e)=>atualizarFuncionario(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

      <TextField className="input" required label="Nome" 
      value={nome} onChange={(e)=>setNome(e.target.value)}
      />
      <TextField className="input" required label="Função" 
      value={funcao}onChange={(e)=>setFuncao(e.target.value)}/>
      <TextField className="input" required label="Contacto" type="number" 
      value={contacto}onChange={(e)=>setContacto(e.target.value)}/>
        
        
        <FormControl >
          <FormLabel htmlFor="Turno">Turno</FormLabel>
          <Select onChange={(e)=>setTurno(e.target.value)} label="Turno" value={turno}>
          <MenuItem value={funcionario.turno}>{funcionario.turno}</MenuItem>
            <MenuItem value={"Manhã"}>Manhã</MenuItem>
            <MenuItem value={"Tarde"}>Tarde</MenuItem>
          </Select>
        </FormControl>

        <FormControl >
          <FormLabel htmlFor="Status">Status</FormLabel>
          <Select onChange={(e)=>setStatus(e.target.value)} label="Status" value={status}>
          <MenuItem value={funcionario.status}>{funcionario.status}</MenuItem>
        
            <MenuItem value={"Ativo"}>Ativo</MenuItem>
            <MenuItem value={"Pendente"}>Pendente</MenuItem>
            <MenuItem value={"Cancelado"}>Cancelado</MenuItem>
          </Select>
        </FormControl>
   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> atualizarFuncionario(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default ModalAtualizar
