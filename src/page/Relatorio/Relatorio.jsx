import { useEffect, useState } from "react"
import {useNavigate} from "react-router-dom"
import {api} from "../../config/auth"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"


const Relatorios =()=>{
const [relatorios, setRelatorios] = useState([])
const navigate = useNavigate()

const pegarRelatorios =async()=>{
try {
    await api.get("/relatorio").then(data=>{
   if(data.mensagem === 'Unauthorization') return navigate("/login")
   console.log(data)
  setRelatorios(data)
    })                                                                                     
} catch (error) {
     console.log(error)                                                                                               
}
}
useEffect(()=>{
 pegarRelatorios()
}, [])
return(
<div>
     <Header/>
     <div className="relatorio">
<ul>
   {relatorios.map(rel=>(
  <li key={rel.id}>
       <div className="opcoes">
        <a href="#" style={{color: '#fff'}}>{rel.Relatorios}</a>
       </div>
       <div className="inform">
         <span>data {rel.data}</span>
         <span>cliente {rel.cliente}</span>
         <span>peso {rel.peso}</span>
         <span>taxaReclag {rel.taxaReclag}</span>
         <span>resumoOper {rel.resumoOper}</span>
       </div>
  </li>
   ))}
</ul>
</div>
     <Footer/>
</div>
)
}

export default Relatorios