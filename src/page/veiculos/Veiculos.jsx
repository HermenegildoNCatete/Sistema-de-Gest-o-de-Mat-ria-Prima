import { useEffect, useState } from "react"
import { api } from "../../config/auth"
import { useNavigate } from "react-router-dom"
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/footer"
import "./Veiculos.css"

const Veiculos = ()=>{

const [veiculo, setVeiculo] = useState([])
const navigate = useNavigate()

const buscarVeiculos = async()=>{
try {
api.get("veiculos").then(data=>{
if (data.data.mensagem === 'Usuario Nao autorizado')
return navigate("/login")
console.log(data.data)
setVeiculo(data.data) // porque
})
} catch (error) {
console.log(error)
}
}
useEffect(()=>{
buscarVeiculos()
}, [])
return(
<div style={{height: "100vh"}}>
  <Header/>
  <div className="veiculos">
<ul > 
{veiculo.map(veic=>(
  <li key={veic.id}>

   <div className="opcoes">
   <a href="#" style={{color: '#fff'}}>{veic.tipoResiduo}</a>
   </div>
   
   <div className="informacao">
   <span>placaVeiculo: {veic.placaVeiculo}</span>
   <span>modelo: {veic.modelo}</span>
    <span>capacidade: {veic.capacidade}</span>
    <span>estado: {veic.status}</span>
    <span>roteiroColeta: {veic.roteiroColeta}</span>
   </div>
 </li>
))}
</ul>
</div>
  <Footer/>
</div>
)
}

export default Veiculos