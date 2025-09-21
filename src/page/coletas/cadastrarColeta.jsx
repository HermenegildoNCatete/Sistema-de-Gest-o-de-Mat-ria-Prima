// import { useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../../config/auth"
// import { TextField } from "@mui/material"
// import './CadastrarColeta.css'
// import Footer from "../../components/Footer/footer"
// import Header from "../../components/Header/Header"


// const CadastrarColeta = ()=>{
// const [client, setClient] = useState("")
// const [enderecoColet, setEnderecoColet] = useState("")
// const [tipoResiduo, setTipoResiduo] = useState("")
// const [quantEstimada, setQuantEstimada] = useState("")
// const [status, setStatus] = useState("")
// const navigate = useNavigate()
// const [mensagem, setMensagem] = useState({type: "", sms: ""})

// const cadastrarColetas = async(e)=>{
// e.preventDefault()

// await api.post("/coleta", {
// client, enderecoColet, tipoResiduo, quantEstimada, status
// }).then(data=>{

// if(data.mensagem === "Unauthorization") return navigate("/login")

// if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "Erro ao criar Coletas"})

// if(data.data.mensagem === "Sucesso") return setMensagem({type: "sucesso", sms: "Sucesso ao criar Coleta"})

// }).catch(error=>setMensagem({type: "error", sms: "erro ao criar Coletas"}))
// }
// return(
// <div>
//   <Header/>
//   <div className="coletas">
//  <div className="conteuCol">
//    <form onSubmit={(e)=>cadastrarColetas(e)}>

//       {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

//       <TextField className="input" required label="cliente" value={client}onChange={(e)=>setClient(e.target.value)}/>
//       <TextField className="input" required label="enderColta" value={enderecoColet}onChange={(e)=>setEnderecoColet(e.target.value)}/>
//       <TextField className="input" required label="tipoResduo" value={tipoResiduo}onChange={(e)=>setTipoResiduo(e.target.value)}/>
//       <TextField className="input" required label="quantEstmda" value={quantEstimada}onChange={(e)=>setQuantEstimada(e.target.value)}/>
//       <TextField className="input" required label="status" value={status}onChange={(e)=>setStatus(e.target.value)}/>
//          <button type="submit">Cadastrar Coleta</button>
//    </form>
//  </div>
// </div>
//   <Footer/>
// </div>
// )
// }
// export default CadastrarColeta;
                                    
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../config/auth"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import './CadastrarColeta.css'
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"

const CadastrarColeta = ()=>{
const [client, setClient] = useState("")
const [enderecoColet, setEnderecoColet] = useState("")
const [tipoResiduo, setTipoResiduo] = useState("")
const [quantEstimada, setQuantEstimada] = useState("")
const [status, setStatus] = useState("")
const navigate = useNavigate()
const [mensagem, setMensagem] = useState({type: "", sms: ""})

const cadastrarColetas = async(e)=>{
e.preventDefault()

await api.post("/coleta", {
client, enderecoColet, tipoResiduo, quantEstimada, status
}).then(data=>{

if(data.mensagem === "Unauthorization") return navigate("/login")

if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "Erro ao criar Coletas"})

if(data.data.mensagem === "Sucesso") return setMensagem({type: "sucesso", sms: "Sucesso ao criar Coleta"})

}).catch(error=>setMensagem({type: "error", sms: "erro ao criar Coletas"}))
}
return(
<div>
  <Header/>
  <div className="coleta">
 <form onSubmit={(e)=>cadastrarColetas(e)} className="formColeta">
 <h2>Cadastro Coletas</h2>
      {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

      <TextField className="input" required label="Cliente" value={client}onChange={(e)=>setClient(e.target.value)}/>
      <TextField className="input" required label="Endereço Colta" value={enderecoColet}onChange={(e)=>setEnderecoColet(e.target.value)}/>
      <TextField className="input" required label="Quantidade Estimada" type="number" value={quantEstimada}onChange={(e)=>setQuantEstimada(e.target.value)}/>
       
      <FormControl className="formControl1">
          <FormLabel htmlFor="tipoResduo"> Tipo de Residuo</FormLabel>
          <Select onChange={(e)=>setTipoResiduo(e.target.value)} label="tipoResduo">
            <MenuItem value={"Plástico"}>Plástico</MenuItem>
            <MenuItem value={"Papel e Papelão"}>Papel e Papelão</MenuItem>
            <MenuItem value={"Vidro"}>Vidro</MenuItem>
            <MenuItem value={"Metais"}>Metais</MenuItem>
            <MenuItem value={"Tecidos(têxtis)"}>Tecidos têxtis</MenuItem>
          </Select>
        </FormControl>

        <FormControl className="formControl1">
          <FormLabel htmlFor="Status">Status</FormLabel>
          <Select onChange={(e)=>setStatus(e.target.value)} label="Status">
            <MenuItem value={"Ativo"}>Ativo</MenuItem>
            <MenuItem value={"Pendente"}>Pendente</MenuItem>
            <MenuItem value={"Cancelado"}>Cancelado</MenuItem>
          </Select>
        </FormControl>
         <button className="btnColeta" type="submit">Cadastrar Coleta</button>
   </form>
</div>
  <Footer/>
</div>
)
}
export default CadastrarColeta;

                                                                                                    