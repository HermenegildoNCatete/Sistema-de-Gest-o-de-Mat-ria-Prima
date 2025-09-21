import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../config/auth"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import "./cadastrarServico.css"

const CadastrarServico =()=>{
const [precoQuilgm, setPrecoQuilgm] = useState("")
const [taxaAdcions, setTaxaAdcions] = useState("")
const [dataAtualzacao, setDataAtuallzcao] = useState("")
const [fk_tipoResiduo, setFk_tipoResiduo] = useState('')
const [mensagem, setMensagem] = useState("")
const [peg, setPeg] = useState([])
const navigate = useNavigate()

const pegarResiduos = async()=>{
 await api.get("/residuo").then(data=>{
  console.log(data.data.response)
  setPeg(data.data.response)                                                                                                
 })
}
useEffect(()=>{
pegarResiduos()
}, [])

const pegarServicos = async(e)=>{
     e.preventDefault()
     await api.post("/tarifa",{
      fk_tipoResiduo,
       precoQuilgm, taxaAdcions, 
     }).then(data=>{
    if(data.mensagem === 'Unauthorization') return navigate("/login")
       console.log(data.data)

    if (data.data.mensagem === "error") return setMensagem({type: "error", sms: "Erro ao cadastrar servico"})
   
    if(data.data.mensagem === "sucesso") return setMensagem({type: "sucesso", sms: "sucesso na criacao de servico"})
}).catch(error=>setMensagem({type: "error", sms: "erro ao crirar servico"}))                                                                                               
}

return(
  <div>
   <Header/>
   <div className="servico">
     <form className="formServico" onSubmit={(e)=>pegarServicos(e)}>
      <h2>Cadastre aqui o seu Sevico</h2>
     {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

       <TextField className="input" required label="Preço kg" type="number" value={precoQuilgm} onChange={(e)=>setPrecoQuilgm(e.target.value)}/>
       <TextField className="input" required label="Taxa Adicionais" type="number" value={taxaAdcions} onChange={(e)=>setTaxaAdcions(e.target.value)}/>
       <TextField type="date" className="input" required label="Data Atualização" value={Date} onChange={(e)=>setDataAtuallzcao(e.target.value)}/>

        <FormControl>
           <FormLabel htmlFor="TipoResiduo">Tipo Residuo</FormLabel>

           <Select label="TipoResiduo" onChange={e=> setFk_tipoResiduo(e.target.value)}>
              
            {
             peg.map(p=>(
              <MenuItem key={p.id} value={p.id}>{p.nome}</MenuItem>
             ))
            }

           </Select>
        </FormControl>
       <button className="btnServico" type="submit">Cadastrar Servico</button>
     </form>
  </div>
   <Footer/>
  </div>
)
}

export default CadastrarServico