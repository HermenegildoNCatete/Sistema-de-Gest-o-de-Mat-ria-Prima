import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../config/auth"
import dateTime from "../../utils/time"


const Servicos =()=>{
const [servico, setServico] = useState([])
const navigate = useNavigate()
const [data, setData] = useState("")


const pegarServicos =async()=>{
try {
    await api.get("/tarifa").then(data=>{
    if(data.mensagem === "Unauthorization") return navigate("/login")
        
       setServico(data.data)
    })                                                                                          
} catch (error) {
   console.log(error)                                                                                                 
}
}
useEffect(()=>{
pegarServicos()
}, [])

return(
<div className="serivco">
  <ul>
    {servico.map(serv=>(
    <li key={serv.id}>

       <div className="opcoes">
         <a href="#" style={{color: '#fff'}}>{serv.Servico}</a>
       </div>
        <div className="inform">
            <span>Tipo de Residuo {serv?.tipoResiduo?.nome} </span>
            <span>Preco kg {serv.precoQuilgm} </span>
            <span>Taxa Adicionais {serv.taxaAdcions} </span>
            <span>Data Atualizacao {dateTime(serv.dataAtualzacao)} </span>
        </div>
    </li>
    ))}
  </ul>
</div>
)
}
export default Servicos

