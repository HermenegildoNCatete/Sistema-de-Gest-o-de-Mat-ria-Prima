import { useEffect, useState } from 'react'
import './modal.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'
import Error from '../../../../hook/message/error/Error'


const Modal = ({setVisible, visible})=>{
const [nomeLocal, setNomeLocal] = useState("")
const [tipoResiduo, setTipoResiduo] = useState("")
const [qt, setQt] = useState("")
const [fk_motorista, setFk_motorista] = useState("")
const [motoristas, setMotoristas] = useState([])
const [visibleSucess, setVisibleSucess] = useState(false)
const [visibleModalError, setVisibleModalError] = useState(false)
const [message, setMessage] = useState("")

const navigate = useNavigate()

useEffect(()=>{
  getMotorista()
}, [])
const cadastrarDestino = async(e)=>{
e.preventDefault()

await api.post("/destino", {
nomeLocal, tipoResiduo, qt, fk_motorista
}).then(data=>{

if(data.mensagem === "Unauthorization") return navigate("/login")
if(data.data?.type === "aviso"){
  setMessage(data.data.mensagem)
  setVisibleModalError(true)
  return
}
if(data.data.mensagem === "error") {
  setMessage("erro ao criar Destino")
  setVisibleModalError(true)
  return 

}

if(data.data.mensagem === "success") return setVisibleSucess(true)

}).catch(error=>{
  setMessage("erro ao criar Destino")
  setVisibleModalError(true)
})
}

const getMotorista = async()=>{
    await api.get(`/motorista`).then(data=>{
     if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
      setMotoristas(data.data)
    })
    }  

return(
<div className='modal'>
   {
      visibleModalError && <Error message={message} 
      setVisible={setVisibleModalError}/>
    }
{
 visibleSucess && <Success messagem={"Destino Criado com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlay">
 <form onSubmit={(e)=>cadastrarDestino(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 

      <TextField className="input" required label="Nome Local" 
      value={nomeLocal}onChange={(e)=>setNomeLocal(e.target.value)}/>
     <TextField className="input" required label="Quantidade" type="number" 
      value={qt}onChange={(e)=>setQt(e.target.value)}/>
      
      <FormControl fullWidth>
          <FormLabel htmlFor="tipoResduo"> Tipo de Residuo</FormLabel>
          <Select onChange={(e)=>setTipoResiduo(e.target.value)} label="tipoResduo" 
          style={{display: "flex", flexDirection: "column"}}>
            <MenuItem value={"Plástico"}>Plástico</MenuItem>
            <MenuItem value={"Papel e Papelão"}>Papel e Papelão</MenuItem>
            <MenuItem value={"Vidro"}>Vidro</MenuItem>
            <MenuItem value={"Metais"}>Metais</MenuItem>
            <MenuItem value={"Tecidos(têxtis)"}>Tecidos têxtis</MenuItem>
          </Select>
      </FormControl>

      <FormControl>

          <FormLabel htmlFor="Motorista"> Motorista </FormLabel>
          <Select onChange={(e)=>setFk_motorista(e.target.value)} label="motorista" 
          value={fk_motorista}
          style={{display: "flex", flexDirection: "column"}}>

            {/* <MenuItem value={coleta.tipoResiduo}>{coleta.tipoResiduo}</MenuItem> */}
            {
              motoristas.map(f=>(
              <MenuItem value={f.id} key={f.id}>{f.funcionario.nome}</MenuItem>
              ))
            }
            
          </Select>
      </FormControl>

   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> cadastrarDestino(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default Modal
