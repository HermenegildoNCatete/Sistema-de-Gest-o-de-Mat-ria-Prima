import { useEffect, useState } from 'react'
import './modalAtualizar.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'


const ModalAtualizar = ({setVisible, visible, id})=>{
const [nomeLocal, setNomeLocal] = useState("")
const [tipoResiduo, setTipoResiduo] = useState("")
const [qt, setQt] = useState("")
const [fk_motorista, setFk_motorista] = useState("")
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

const [destino, setDestino] = useState({}) // como um objeto ({})
const [motorista, setMotorista] = useState([]) // como um objeto ({})

useEffect(()=>{
  getMotorista()
}, [])

// criar uma funcao para pegar os dados existente
const pegarDestino = async ()=>{
  await api.get(`/destino/${id}`).then(data=>{
    if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
      setNomeLocal(data.data.nomeLocal)
      setTipoResiduo(data.data.tipoResiduo)
      setQt(data.data.qt)
      setDestino(data.data)
      console.log(data.data)
  })
}

useEffect(()=>{
  pegarDestino()
}, [id])

const atualizarDestino = async(e)=>{
e.preventDefault()

if (!nomeLocal || !qt || !tipoResiduo || !fk_motorista) 
  return alert("Todos os campos são obrigatórios!")

await api.put(`/destino/${id}`, {
nomeLocal, tipoResiduo, qt: parseInt(qt), fk_motorista
}).then(data=>{
  console.log(data.data)

if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")

if(data.data.mensagem === "success") {
  setNomeLocal("")
  setQt("")
  setTipoResiduo("")
  return setVisibleSucess(true)
}

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar Destino"}))
}

const getMotorista = async()=>{
  await api.get(`/motorista`).then(data=>{
    console.log(data.data)
   if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
    setMotorista(data.data)
  })
  } 

return(
<div className='modal'>
{
 visibleSucess && <Success messagem={"DEstino Atualizado com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlay">
 <form onSubmit={(e)=>atualizarDestino(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

      <TextField className="input" required label="nome do Local" 
      value={nomeLocal} onChange={(e)=>setNomeLocal(e.target.value)}
      
      />
      <TextField className="input" required label="Tipo de Residuo" 
      value={tipoResiduo}onChange={(e)=>setTipoResiduo(e.target.value)}/>
      
      <TextField className="input" required label="Quantidade por Quilograma" type="number" 
      value={qt}onChange={(e)=>setQt(e.target.value)}/>
       
      <FormControl>
          <FormLabel htmlFor="Funcionario"> Motorista </FormLabel>
          <Select onChange={(e)=>setFk_motorista(e.target.value)} label="motorista" 
          value={fk_motorista}
          style={{display: "flex", flexDirection: "column"}}>

            <MenuItem value={destino?.motorista?.id} >{destino?.motorista?.funcionario?.nome}</MenuItem>
            {
              motorista.map(f=>(
              <MenuItem value={f.id} key={f.id}>{f.funcionario.nome}</MenuItem>
              ))
            }
            
          </Select>
      </FormControl>

        
   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> atualizarDestino(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default ModalAtualizar
