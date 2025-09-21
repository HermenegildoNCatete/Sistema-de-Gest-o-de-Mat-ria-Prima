import { useEffect, useState } from 'react'
import './modalAtualizar.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'


const ModalAtualizar = ({setVisible, visible, id})=>{
const [client, setClient] = useState("")
const [enderecoColet, setEnderecoColet] = useState("")
const [tipoResiduo, setTipoResiduo] = useState("")
const [quantEstimada, setQuantEstimada] = useState("")
const [status, setStatus] = useState("")
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

const [coleta, setColeta] = useState({}) // como um objeto ({})


// criar uma funcao para pegar os dados existente
const pegarColeta = async ()=>{
  await api.get(`/coleta/${id}`).then(data=>{
    if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
      setClient(data.data.client)
      setEnderecoColet(data.data.enderecoColet)
      setQuantEstimada(data.data.quantEstimada)
      setColeta(data.data)
      setTipoResiduo(data.data.tipoResiduo)
      setStatus(data.data.status)
      console.log(data.data)
  })
}

useEffect(()=>{
  pegarColeta()
}, [id])

const atualizarColetas = async(e)=>{
e.preventDefault()

if (!tipoResiduo || !status || !enderecoColet || !client || !quantEstimada) 
  return alert("Todos os campos são obrigatórios!")

await api.put(`/coleta/${id}`, {
client, enderecoColet, tipoResiduo, quantEstimada, status
}).then(data=>{

if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")

if(data.data.mensagem === "success") {
  setClient("")
  setColeta("")
  setEnderecoColet("")
  setQuantEstimada("")
  setStatus("")
  setTipoResiduo("")
  return setVisibleSucess(true)
}

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar Coletas"}))
}

return(
<div className='modal'>
{
 visibleSucess && <Success messagem={"Coleta Atualizada com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlay">
 <form onSubmit={(e)=>atualizarColetas(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

      <TextField className="input" required label="Cliente" 
      value={client} onChange={(e)=>setClient(e.target.value)}
      
      />
      <TextField className="input" required label="Endereço Colta" 
      value={enderecoColet}onChange={(e)=>setEnderecoColet(e.target.value)}/>
      <TextField className="input" required label="Quantidade Estimada" type="number" 
      value={quantEstimada}onChange={(e)=>setQuantEstimada(e.target.value)}/>
       
      <FormControl>
          <FormLabel htmlFor="tipoResduo"> Tipo de Residuo</FormLabel>
          <Select onChange={(e)=>setTipoResiduo(e.target.value)} label="tipoResduo" 
          value={tipoResiduo}
          style={{display: "flex", flexDirection: "column"}}>

            <MenuItem value={coleta.tipoResiduo}>{coleta.tipoResiduo}</MenuItem>

            <MenuItem value={"Plástico"}>Plástico</MenuItem>
            <MenuItem value={"Papel e Papelão"}>Papel e Papelão</MenuItem>
            <MenuItem value={"Vidro"}>Vidro</MenuItem>
            <MenuItem value={"Metais"}>Metais</MenuItem>
            <MenuItem value={"Tecidos(têxtis)"}>Tecidos têxtis</MenuItem>
          </Select>
      </FormControl>

        <FormControl >
          <FormLabel htmlFor="Status">Status</FormLabel>
          <Select onChange={(e)=>setStatus(e.target.value)} label="Status" value={status}>
          <MenuItem value={coleta.status}>{coleta.status}</MenuItem>
        
            <MenuItem value={"Ativo"}>Ativo</MenuItem>
            <MenuItem value={"Pendente"}>Pendente</MenuItem>
            <MenuItem value={"Cancelado"}>Cancelado</MenuItem>
          </Select>
        </FormControl>
   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> atualizarColetas(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default ModalAtualizar
