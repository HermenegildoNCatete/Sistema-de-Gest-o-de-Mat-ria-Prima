import { useEffect, useState } from "react"
import {api} from "../../../../config/auth"
import Footer from "../../../../components/Footer/footer"
import Header from "../../../../components/Header/Header"


const RelatorioFrotaVeiculo =()=>{
const [dados, setdados] = useState([])

useEffect(()=>{
relatorioFrotaVeiculo()
}, [])

const relatorioFrotaVeiculo =async()=>{
try {
   await api.get("/relatorio_veiculos").then(data=>{
  setdados(data.data)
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
    <tr><th colSpan={5} style={{textAlign: "center"}}> Relatorio Frta Veiculo</th></tr>
    <tr>
      <th>Id da Ordem</th>
      <th>Placa do Veiculo</th>
      <th>Modelo</th>
      <th>Capacidade</th>
      <th>Status</th>
    </tr>
  </thead>
  
  <tbody>
    {
     dados.map((d, i)=>(
      <tr key={d?.id}>
        <td>{i + 1}</td>
        <td>{d?.placVeiculo}</td>
        <td>{d?.modelo}</td>
        <td>{d?.capacidade}</td>
        <td>{d?.status}</td>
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
export default RelatorioFrotaVeiculo