import { useEffect, useState } from "react"
import { api } from "../../config/auth"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import "./CadastrarRelatorio.css"

const CadastraRelatorio = ()=>{
const [data, setData] = useState("")
const [cliente, setCliente] = useState("")
const [peso, setPeso] = useState("")
const [taxaReclag, setTaxaReclag] = useState("")
const [resumoOper, setResumoOper] = useState("")
const [fk_funcionario, setFk_funcionario] = useState("")

const [func, setFunc] = useState([])
const pegarFuncionario = async()=>{
await api.get('funcionario').then(data=>{
setFunc(data.data)
console.log(data.data)
})
}
useEffect(()=>{
pegarFuncionario()
}, [])

const hendleRelatorio =async(e)=>{
e.preventDefault()
try {
    await api.post("/relatorio", {
   data,
   cliente, 
   peso,
   taxaReclag, 
   resumoOper, 
   fk_funcionario
    }).then(data=>{
   console.log(data.data)
   if(data.data.mensagem === 'success') return alert("Relatorio criado com sucesso")
    })                                                                                                
} catch (error) {
    console.log(error)                                                                                                
}
}
   return(
    <div>
      <Header/>
      <div className="relatorio">
      <form className="formRelatorio" onSubmit={e=>hendleRelatorio(e) }>
        <h2>Cadastro de Relatorio</h2>
       <TextField className="input" required label="data" value={data}onChange={(e)=>setData(e.target.value)}/>
       <TextField className="input" required label="cliente" value={cliente}onChange={(e)=>setCliente(e.target.value)}/>
       <TextField className="input" required label="peso" value={peso}onChange={(e)=>setPeso(e.target.value)}/>
       <TextField className="input" required label="taxaReclag" value={taxaReclag}onChange={(e)=>setTaxaReclag(e.target.value)}/>
       <TextField className="input" required label="resumoOper" value={resumoOper}onChange={(e)=>setResumoOper(e.target.value)}/>
      
      <FormControl fullWidth>
        <FormLabel htmlFor="Funcionario">Funcionario</FormLabel>
        <Select label='Funcionario' onChange={e=> setFk_funcionario(e.target.value)}>
        {
         func.map(fun=>(
         <MenuItem key={fun.id} value={fun.id}>{fun.data}</MenuItem>
         ))
        }

        </Select>
      </FormControl>

      <button className="btnrelat" type="submit">Cadastrar Relatorio</button>
      </form>
    </div>
      <Footer/>
    </div>
   )
  }
 export default CadastraRelatorio