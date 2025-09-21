import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import { useEffect, useState } from "react"
import { api } from "../../config/auth"
import { useNavigate } from "react-router-dom"
import './CadastrarDestino.css'
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"


const CadastrarDestino = ()=>{
const [nomeLocal, setNomeLocal] = useState("")
const [endereco, setEndereco] = useState("")
const [tipoResiduo, setTipoResiduo] = useState("")
const [capacidade, setCapacidade] = useState("")
const [fk_funcionario, setFk_funcionario ] = useState("")
const [status, setStatus] = useState("")
const navigate = useNavigate()

const [mensagem, setMensagem] = useState()
const [func, setFunc]= useState([])

async function getFuncionario(){
await api.get('/funcionario').then(data=>{
setFunc(data.data)
})
} 
useEffect(()=>{
getFuncionario()
},[])
  const CadastrarDestinos = async(e)=>{
  e.preventDefault()
  await api.post("/destino",{
    nomeLocal, endereco, tipoResiduo, capacidade,fk_funcionario
  }).then(data=>{
    console.log(data)
  if(data.mensagem === "Unauthorization") return navigate("/login")
  
    if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "Errro ao criar destino"})
  
      if(data.data.mensagem === "sucesso") return setMensagem({type: "sucesso", sms: "sucesso ao criar destiono"})
  }).catch(error=> console.log(error)) 
  }
  
return(
<div>
  <Header/>
  <div className="destino">
<form onSubmit={(e)=>CadastrarDestinos(e)} className="formDestino">
  <h2>Cadastro sobre destino</h2>
<div>
  
<TextField className="input" required label="Nome Local" value={nomeLocal}onChange={(e)=>setNomeLocal(e.target.value)} />
<TextField className="input" required label="Endereço" value={endereco}onChange={(e)=>setEndereco(e.target.value)}/>
<TextField className="input" required label="Capacidade" type="number" value={capacidade}onChange={(e)=>setCapacidade(e.target.value)}/>
 {/* criar uma tabela capacidade */}
</div>

<FormControl className="formControlDestino">
          <FormLabel htmlFor="tipoResduo"> Tipo de Resíduo</FormLabel>
          <Select onChange={(e)=>setTipoResiduo(e.target.value)} label="tipoResduo">
            <MenuItem value={"Plástico"}>Plástico</MenuItem>
            <MenuItem value={"Papel e Papelão"}>Papel e Papelão</MenuItem>
            <MenuItem value={"Vidro"}>Vidro</MenuItem>
            <MenuItem value={"Metais"}>Metais</MenuItem>
            <MenuItem value={"Tecidos(têxtis)"}>Tecidos têxtis</MenuItem>
          </Select>
        </FormControl>

<FormControl className="formControlDestino">
<FormLabel htmlFor="funcionario">Funcionario</FormLabel>

<Select label='Funcionario' onChange={e => setFk_funcionario(e.target.value)} >

{
func.map(f=>(
<MenuItem key={f.id} value={f.id}>{f.nome}</MenuItem>
))
}
</Select>
</FormControl>

<button type="submit" className="btn">Cadastrar Destino</button>
</form>
</div>
  <Footer/>
</div>
)
}
export default CadastrarDestino
