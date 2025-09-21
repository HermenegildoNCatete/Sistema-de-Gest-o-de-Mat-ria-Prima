import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../config/auth"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import './CadastrarFuncionario.css'

const CadastrarFuncionario =()=>{
const [nome, setNome] = useState("")
const [funcao, setFuncao] = useState("")
const [turno, setTurno] = useState("")
const [contacto, setContacto] = useState("")
const [status, setStatus] = useState("")
const [mensagem, setMensagem] = useState({type: "", sms: ""})
const navigate = useNavigate()

const pegarFuncionarios = async(e)=>{
 e.preventDefault()
 console.log("passou")
 await api.post("/funcionario", {

 nome, funcao, turno, contacto, status
}).then(data=>{
console.log('data.data')

if(data.mensagem === "Unauthorization") return navigate("/login")
if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "erro ao Cadastrar funcionario"})
if(data.data.mensagem === "success") {
setNome("")
setFuncao("")
setTurno("")
setContacto("")
setStatus("")
return setMensagem({type: "success", sms: "Success em criar Funcionario"})
}
 }).catch(error=> console.log(error))
}
return(
<div>
 <Header/>
 <div className="funcionario">
 
  <form onSubmit={(e)=> pegarFuncionarios(e)} className="formFun">
  <h2>Cadastrar funcionarios</h2>
  {mensagem.type === "success"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

  <TextField className="input" required label="nome" value={nome}onChange={(e)=>setNome(e.target.value)}/>
  <TextField className="input" required label="função" value={funcao}onChange={(e)=>setFuncao(e.target.value)}/>
 <TextField className="input" required label="contacto" type="number" value={contacto}onChange={(e)=>setContacto(e.target.value)}/>
  {/* E normal meter o numero do telefone com o tipo "number" */}
 
      <FormControl className="formContDestin">
                <FormLabel htmlFor="Status">Status</FormLabel>
                <Select onChange={(e)=>setStatus(e.target.value)} label="Status">
                  <MenuItem value={"Ativo"}>Ativo</MenuItem>
                  <MenuItem value={"Inativo"}>Inativo</MenuItem>
                  <MenuItem value={"Cancelado"}>Cancelado</MenuItem>
                </Select>
              </FormControl>

              <FormControl className="formContDestin">
                <FormLabel htmlFor="Turno">Turno</FormLabel>
                <Select onChange={(e)=>setTurno(e.target.value)} label="Turno">
                  <MenuItem value={"Manhã"}>Manhã</MenuItem>
                  <MenuItem value={"Tarde"}>Tarde</MenuItem>
                </Select>
              </FormControl>
  <button className="btnFun" type="submit">Cadastrar Funcionario</button>
  </form>
 

</div>
 <Footer/>
</div>
)
}
export default CadastrarFuncionario
