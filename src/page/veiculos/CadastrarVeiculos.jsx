import { useEffect, useState } from "react"
import { api } from "../../config/auth"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import "./CadastrarVeiculos.css"

const CadastrarVeiculo = ()=>{

const [placVeiculo, setPlacVeiculo] = useState("")
const [modelo, setModelo] = useState("")
const [capacidade, setCapacidade] = useState("")
const [status, setStatus] = useState("")
const [fk_funcionario, setFk_funcionario] = useState("")

const [func, setFunc] = useState([])

async function pegarFunc (){
   await api.get('/funcionario').then(data=>{
    setFunc(data.data)
    console.log(data.data)
   })
}
useEffect(()=>{
pegarFunc()
},[])

// handle = nome dado a uma funcao 
const handleVeiculos =async(e)=>{
  e.preventDefault()
try {
  await api.post("/veiculos", {
    placVeiculo,
    modelo,
    capacidade,
    status,
    fk_funcionario
   }).then(data=>{
    
    console.log(data.data)
    if(data.data.mensagem === 'success') return alert("Veiculo criado com Sucesso")
   })
} catch (error) {
  console.log(error)
}
}
return(
<div>
  <Header/>
  <div className="veiculos">
<form className="formVeiculos" onSubmit={e=>handleVeiculos(e)}>
<h2>Cadastrar Veiculos</h2>
<TextField className="input" required label="Placa Veículo" value={placVeiculo}onChange={(e)=>setPlacVeiculo(e.target.value)}/>
<TextField className="input" required label="Modelo" value={modelo}onChange={(e)=>setModelo(e.target.value)}/>
<TextField className="input" required label="Capacidade" type="number" value={capacidade}onChange={(e)=>setCapacidade(e.target.value)}/> 

<FormControl className="formControlVei">
  <FormLabel htmlFor="Status">Status</FormLabel>
  <Select onChange={(e)=>setStatus(e.target.value)} label="Status">
    <MenuItem value={"Ativo"}>Ativo</MenuItem>
    <MenuItem value={"Inativo"}>Inativo</MenuItem>
    <MenuItem value={"Cancelado"}>Cancelado</MenuItem>
  </Select>
</FormControl>

<FormControl className="formControlVei" fullWidth>
<FormLabel htmlFor="funcionario">Funcionario</FormLabel>

<Select label='Funcionario' onChange={e => setFk_funcionario(e.target.value)}>

{
func.map(f=>(
<MenuItem key={f.id} value={f.id}>{f.nome}</MenuItem>
))
}
</Select>
</FormControl>

<button className="btnVeiculos" type="submit">Cadastrar Destino</button>
</form>
</div>
  <Footer/>
</div>
)
}
export default CadastrarVeiculo


