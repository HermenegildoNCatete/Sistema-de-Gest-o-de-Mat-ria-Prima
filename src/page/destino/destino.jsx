import { useEffect, useState } from "react"
import {useNavigate } from "react-router-dom"
import { api } from "../../config/auth"
import "./destino.css"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"


const Destinos =()=>{
const [destino, setDestino] = useState([])
const navigate = useNavigate()

const pegarDestinos =async()=>{
try {
    await api.get("destino").then(data=>{
  if(data.mensagem === 'Usuario Nao autorizado')
   return navigate("/login")
   console.log(data.data)
   setDestino(data.data.response)
   // setDestino «» data.data.response e a estrutura do projeto
    })                                                                                                
} catch (error) {
     console.log(error)                                                                                               
}
}
useEffect(()=>{
pegarDestinos()
}, [])
return(
   <div>
      <Header/>
 <div className="destino">
    <ul>
       {destino.map(destin=>(
        <li key={destin.id}>
           <div className="opcDest">
             <a href="#" style={{color: '#fff'}}>{destin.tipoDestino}</a>
           </div>

           <div className="informDesti">
              <span>Local: {destin.nomeLocal}</span>
              <span>endereco: {destin.endereco}</span>
              <span>tipo Residuo: {destin.tipoResiduo}</span>
              <span>capacidade: {destin.capacidade}</span>
              <span>Nome do Funcionario: {destin.funcionario.nome}</span>
           </div>
        </li>
       ))}
    </ul>
 </div>
 <Footer/>
  </div>
)
}

export default Destinos



