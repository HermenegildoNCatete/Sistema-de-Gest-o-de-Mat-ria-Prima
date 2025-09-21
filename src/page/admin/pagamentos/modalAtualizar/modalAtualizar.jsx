import { useEffect, useState } from 'react'
import './modalAtualizar.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'

//cliente, valorPago, metodoPagament, statusPagament

const ModalAtualizar = ({setVisible, visible, id})=>{
const [valorPago, setValorPago] = useState("")
const [metodoPagament, setMetodoPagament] = useState("")
const [statusPagament, setStatusPagament] = useState("")
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

// criar uma funcao para pegar os dados existente
const pegarPagammento = async ()=>{
  await api.get(`/pagamento/${id}`).then(data=>{
    if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
      setValorPago(data.data.valorPago)
      setMetodoPagament(data.data.metodoPagament)
     setStatusPagament(data.data.statusPagament)
      console.log(data.data)
  })
}

useEffect(()=>{
  pegarPagammento()
}, [id])

const atualizarPagamento = async(e)=>{
e.preventDefault()

if (!valorPago || !metodoPagament || !statusPagament) 
  return alert("Todos os campos são obrigatórios!")

await api.put(`/pagamento/${id}`, {
 valorPago, metodoPagament, statusPagament
}).then(data=>{
console.log(data.data)
if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")

if(data.data.mensagem === "success") {
  setValorPago("")
  setMetodoPagament("")
  setStatusPagament("")
  return setVisibleSucess(true)
}

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar Coletas"}))
}

return(
<div className='modalPagam'>
{
 visibleSucess && <Success messagem={"Pagamento Atualizado com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlayPagam">
 <form onSubmit={(e)=>atualizarPagamento(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}
        
      <TextField className="input" required label="Valor Pago" type='number' 
      value={valorPago} onChange={(e)=>setValorPago(e.target.value)}
      />

<FormControl>
          <FormLabel htmlFor="metodoPagament"> Método Pagamento</FormLabel>
          <Select onChange={(e)=>setMetodoPagament(e.target.value)} label="Método Pagamento" 
          value={metodoPagament}
          style={{display: "flex", flexDirection: "column"}}>
            <MenuItem value={"Físico"}>Físico</MenuItem>
            <MenuItem value={"Cartão"}>Cartão</MenuItem>
          </Select>
      </FormControl>
       
      <FormControl>
          <FormLabel htmlFor="statusPagament"> Estado pagamento</FormLabel>
          <Select onChange={(e)=>setStatusPagament(e.target.value)} label="Estado Pagamento" 
          value={statusPagament}
          style={{display: "flex", flexDirection: "column"}}>
            <MenuItem value={"Ativo"}>Ativo</MenuItem>
            <MenuItem value={"Pendente"}>Pendente</MenuItem>
            <MenuItem value={"Cancelado"}>Cancelado</MenuItem>
          </Select>
      </FormControl>

   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> atualizarPagamento(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default ModalAtualizar
