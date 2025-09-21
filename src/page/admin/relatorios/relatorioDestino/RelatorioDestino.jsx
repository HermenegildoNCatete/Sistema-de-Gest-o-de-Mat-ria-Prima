import { useEffect, useState } from "react"
import {api} from "../../../../config/auth"
import Footer from "../../../../components/Footer/footer"
import Header from "../../../../components/Header/Header"


const RelatorioDestino =()=>{
const [dados, setDados] = useState([])

useEffect(()=>{
relatorioDestino()
},[])

const relatorioDestino =async()=>{
try {
     await api.get("/relatorio_destino")
     .then(data=>{  
console.log(data.data)
        setDados(data.data)
     })                                                                                               
} catch (error) {
    console.log(error)                                                                                                
}
}
return(
<div>
  <Header/>
<div className="rotaVeiculo">

<table>
<thead>
  <tr><th colSpan={4} style={{textAlign: "center"}}>Relatorio Destino</th></tr>
    <tr>
     <th>Id da Ordem</th>
     <th>Nome Local</th>
     <th>Endereco</th>
     <th>Capacidade</th>
    </tr>
</thead>
 
<tbody>
{
   dados.map((d, i)=>(
   <tr key={d?.id}>
     <td>{i + 1}</td>
     <td>{d?.nomeLocal}</td>
     <td>{d?.endereco}</td>
     <td>{d?.capacidade}</td>
   </tr>
   ))
  }
</tbody>
</table>
</div>
<Footer/>
</div>
)
}

export default RelatorioDestino