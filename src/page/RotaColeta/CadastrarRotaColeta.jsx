import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../config/auth"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import "./CadastrarRotaColeta.css"

const CadastrarRotColta =()=>{
const [nomeRoteiro, setNomeRoteiro] = useState("")
const [veiculo , setVeiculo ] = useState("")
const [listaEndereco , setListaEndereco ] = useState("")
const [data , setData ] = useState("")
const [fk_frotVeiculos, setFk_frotVeiculos] = useState("")
const navigate = useNavigate()

const [frota, setFrota] = useState([])

const pegarFrotaVeiculo =async()=>{
await api.get("/veiculos").then(data=>{
setFrota(data.data)
console.log(data.data)
})
}
useEffect(()=>{
pegarFrotaVeiculo()
}, [])

const handleRotColta =async(e)=>{
     
e.preventDefault()
try {
     // console.log("Passou Agora")
     // quando nao mostra nda ver no back e superar com o json 
     // undefined => 
          // E quando tras isso CadastrarRotaColeta.jsx:22 [{…}] 
     await api.post("/roteiro", {
    nomeRoteiro, 
    veiculo, 
    listaEndereco, 
    fk_frotVeiculos
     }).then(data=>{
     console.log(data)
     if(data.data.response === 'success') return alert("Rota criada com Sucesso")
     })                                                                                              
} catch (error) {
     console.log(error)                                                                                               
}
}
return(
<div>
     <Header/>
     <div className="rota">
  <form className="formRota" onSubmit={e=>handleRotColta(e)}>
  <h2>Cadastrar Rota coleta</h2>
   <TextField className="input" required label="Nome Rota" value={nomeRoteiro}onChange={(e)=>setNomeRoteiro(e.target.value)}/>
   <TextField className="input" required label="Veículo" value={veiculo}onChange={(e)=>setVeiculo(e.target.value)}/>
   <TextField className="input" required label="Endereço" value={listaEndereco}onChange={(e)=>setListaEndereco(e.target.value)}/>
   <TextField type="date" className="input" value={data}onChange={(e)=>setData(e.target.value)}/>
  
  <FormControl fullWidth className="selectVeic">
  <FormLabel className="frotVeiculos">Frota Veiculo</FormLabel>
  <Select label='frotaVeiculos' onChange={e => setFk_frotVeiculos(e.target.value)}>
     {
      frota.map(fr=>(
      <MenuItem key={fr.id} value={fr.id}>{fr.placVeiculo}</MenuItem>
      ))
     }
  </Select>
  </FormControl>

  <button className="btnRota" type="submit">Cadastrar Rota </button>
  </form>
</div>
     <Footer/>
</div>
)
}
export default CadastrarRotColta