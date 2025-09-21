import { useEffect, useState } from "react";
import { api } from "../../../../config/auth";
import Footer from "../../../../components/Footer/footer"
import Header from "../../../../components/Header/Header"

const RelatorioTarifa =()=>{ 
const [dados, setDados] = useState([])

useEffect(()=>{
relatorioTarifa()
}, [])

const relatorioTarifa =async()=>{
try {
    await api.get("/tarifa").then(data=>{
    setDados(data.data)
    })                                                                                               
} catch (error) {
   console.log(error);
                                                                                                    
}
}
return(
 <div>
  <Header/>
  <div className="tarifa">
  
   <table>
     <thead>
       <tr><th colSpan={4} style={{textAlign: "center"}}>Relatorio Tarifa</th></tr>
       <tr>
        <th>id da ordem </th>
        <th>Preco em Quilograma </th>
        <th>Taxa Adicionais</th>
        <th>Data Atualizacao</th>
       </tr>
     </thead>
     <tbody>
       {
        dados.map((d, i)=>(
        <tr key={d?.id}>
        <td>{i + 1}</td>
        <td>{d?.precoQuilgm}</td>
        <td>{d?.taxaAdcions }</td>
        <td>{d?.dataAtualzacao}</td>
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
export default RelatorioTarifa

