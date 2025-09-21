import { useEffect, useState } from "react"
import { api } from "../../../../config/auth"
import Footer from "../../../../components/Footer/footer"
import Header from "../../../../components/Header/Header"

const ReltrioRotroColta = ()=>{

const [dados, setDados] = useState([])

useEffect(()=>{
reltrioRotroColta()
}, [])

const reltrioRotroColta =async()=>{
try {
    await api.get("/relatorio_roteiroColeta").then(data=>{
    setDados(data.data)
    })                                                                                                
} catch (error) {
     console.log(error)                                                                                               
}
}
return(
<div>
  <Header/>
  <div className="rotaColeta">
<table>
 <thead>
   <tr><th colSpan={6} style={{textAlign: "center"}}>Relatorio Rotas Coletas</th></tr>
   <tr>
      <th>Id da Ordem </th>
      <th>Nome Da Rota </th>
      <th>Veiculo </th>
      <th>Funcionario </th>
      <th>Lista de Endereco </th>
      <th>Data </th>
   </tr>
 </thead>

 <tbody>
   {
     dados.map((d, i)=>(
      <tr key={d?.id}>
       <td>{i + 1}</td>
       <td>{d?.nomeRoteiro}</td>
       <td>{d?.veiculo}</td>
       <td>{d?.funcionario}</td>
       <td>{d?.listaEndereco}</td>
       <td>{d?.data}</td>
      </tr>
     )
     )
   }
 </tbody>
</table>
</div>
  <Footer/>
</div>
)
}

export default ReltrioRotroColta

// nao passa tudo por causa do metodo cadastrar que nao passa