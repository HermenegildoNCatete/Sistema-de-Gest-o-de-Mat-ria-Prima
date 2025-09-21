import { useEffect, useState } from "react"
import { api } from "../../config/auth"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import "./CadastrarResiduo.css"

const CadastrarResiduo =()=>{
const [nome, setNome] = useState("")
const [clasFiccao, setClasFiccao] = useState("")
const [descricao, setDescricao] = useState("")
const [requistColta, setRequistColta] = useState("")
const [fk_localDestino, setFk_localDestino] = useState("")

const [dest, setDest] = useState([])

async function pegarDestin (){
 await api.get("/destino").then(data=>{
console.log(data.data)
setDest(data.data.response)
  
 })
}
useEffect(()=>{
pegarDestin()
}, [])

const handleResiduo =async(e)=>{
e.preventDefault()
try {
await api.post("/residuo", {
nome,
clasFiccao,
descricao,
requistColta,
fk_localDestino
}).then(data=>{

console.log(data.response)
if(data.data.mensagem === "Sucesso") return alert("Residuo criado com Sucesso")
})
} catch (error) {
console.log(error)
}
}
return(
 <div>
   <Header/>
   <div className="residuos">

     <form className="formResiduo" onSubmit={(e)=>handleResiduo(e)}>
       <h2>Cadastro de Residuo</h2>
        <TextField className="input" required label="Nome" value={nome}onChange={(e)=>setNome(e.target.value)}/>
        <TextField className="input" required label="Classificação" value={clasFiccao}onChange={(e)=>setClasFiccao(e.target.value)}/>
        <TextField className="input" required label="Descrição" value={descricao}onChange={(e)=>setDescricao(e.target.value)}/>
        <TextField className="input" required label="Requisito Coleta" value={requistColta}onChange={(e)=>setRequistColta(e.target.value)}/>
        
<FormControl className="formContResi" fullWidth>
<FormLabel   htmlFor="destino">Destino</FormLabel>

<Select label='Destino' onChange={e => setFk_localDestino(e.target.value)}>

{
dest.map(d=>(
<MenuItem key={d.id} value={d.id}>{d.nomeLocal}</MenuItem>
))
}
</Select>
</FormControl>

<button type="submit" className="btnRes">Cadastrar Residuos</button>
     </form>
  </div>
   <Footer/>
 </div>
)
}
export default CadastrarResiduo