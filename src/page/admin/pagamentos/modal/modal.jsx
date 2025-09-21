import { useState } from 'react'
import './modalPag.css'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../../config/auth'
import { FormControl, FormLabel, MenuItem, Select, TextField } from '@mui/material'
import Success from '../../../../hook/message/Success'

//cliente, valorPago, metodoPagament, statusPagament

const Modal = ({setVisible, visible})=>{
const [cliente, setCliente] = useState("")
const [valorPago, setValorPago] = useState("")
const [metodoPagament, setMetodoPagament] = useState("")
const [statusPagament, setStatusPagament] = useState("")
const [visibleSucess, setVisibleSucess] = useState(false)
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

const cadastrarPagamento = async(e)=>{
e.preventDefault()

await api.post("/pagamento", {
cliente, valorPago, metodoPagament, statusPagament
}).then(data=>{

if(data.mensagem === "Unauthorization") return navigate("/login")

if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "Erro ao criar Pagamento"})

if(data.data.mensagem === "success") return setVisibleSucess(true)

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar pagamento"}))
}

return(
<div className='modalPagamento'>
{
 visibleSucess && <Success messagem={"Pagamento Criado com sucesso!"} setVisible={setVisibleSucess}/>
}
<div className="overlayPagamento">
 <form onSubmit={(e)=>cadastrarPagamento(e)} 
 style={{display: "flex", flexDirection: "column", gap: "20px"}}>
 
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

      <TextField className="input" required label="Cliente" 
      value={cliente}onChange={(e)=>setCliente(e.target.value)}/>
      <TextField className="input" required label="Valor pago" type='number'
      value={valorPago}onChange={(e)=>setValorPago(e.target.value)}/>
       
      <FormControl>
          <FormLabel htmlFor="metodoPagament"> Forma de Pagamento</FormLabel>
          <Select onChange={(e)=>setMetodoPagament(e.target.value)} label="Método Pagamento" 
          style={{display: "flex", flexDirection: "column"}}>
            <MenuItem value={"Físico"}>Físico</MenuItem>
            <MenuItem value={"Cartão"}>Cartão</MenuItem>
          </Select>
      </FormControl>

        <FormControl >
          <FormLabel htmlFor="statusPagament">Status Pagamento</FormLabel>
          <Select onChange={(e)=>setStatusPagament(e.target.value)} label="Estado do Pagamento">
            <MenuItem value={"Ativo"}>Ativo</MenuItem>
            <MenuItem value={"Pendente"}>Pendente</MenuItem>
            <MenuItem value={"Cancelado"}>Cancelado</MenuItem>
          </Select>
        </FormControl>
   </form>
 <div style={{display: "flex", width: "30%", justifyContent: "space-between", marginTop: "10px"}}>
   <button onClick={(e)=> cadastrarPagamento(e)} style={{background: "green"}}>Salvar</button>
   <button onClick={()=>setVisible(!visible)} style={{background: "red"}}>Cancelar</button>
 </div>
</div>
</div>
)
}
export default Modal
