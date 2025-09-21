import { useEffect, useState } from "react"
import {useNavigate} from "react-router-dom"
import { api } from "../../config/auth"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import "./RotaColeta.css"


const RotaColetas =()=>{
const [rota, setRota]= useState([])
const navigate = useNavigate()

const pegarRotas =async()=>{
try {
   await api.get("/roteiro").then(data=>{
   if(data.mensagem === 'Unauthorization') return navigate("/login")
   console.log(data)
   setRota(data.data.response)
   })                                                                                              
} catch (error) {
    console.log(error)                                                                                                
}
}
useEffect(()=>{
pegarRotas()
}, [])
return(
<div>
   <Header/>
   <div className="rota">
<ul>
   {rota.map(rot=>(
  <li key={rot.id}>
       <div className="opcoes">
        <a href="#" style={{color: '#fff'}}>{rot.nomeRoteiro }</a>
       </div>
       
       <div className="inform">
         <span>nome da Roteiro {rot.nomeRoteiro}</span>
         <span>cliente {rot.veiculo}</span>
         <span>peso {rot.peso}</span>
         <span>taxaReclag {rot.listaEndereco}</span>
         <span>resumoOper {rot.data}</span>
       </div>
  </li>
   ))}
</ul>
</div>
   <Footer/>
</div>
)
}
export default RotaColetas