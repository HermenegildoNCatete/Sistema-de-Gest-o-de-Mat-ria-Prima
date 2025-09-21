// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../../config/auth"
// import Header from "../../components/Header/Header"
// import Footer from "../../components/Footer/footer"

// const Pagamentos =()=>{
// const [pagamentos, setPagamentos] = useState([])
// const navigate = useNavigate() 

// const pegarPagamentos =async()=>{
// try {
//      await api.get("/pagamento").then(data=>{
//      if(data.mensagem === "Unauthorization") return navigate("/login")
//      console.log(data.data)
//     setPagamentos(data.data.response)
//      })                                                                                               
// } catch (error) {
//     console.log(error)                                                                                                
// }
// }
// useEffect(()=>{
//  pegarPagamentos()
// }, [])
// return(
//  <div>
//   <Header/>
//   <div className="pagamentos">
//   <ul>
//     {pagamentos.map(pag=>( 
//      <li key={pag.id}>
       
//        <div className="opcoes">
//          <a href="#" style={{color: 'blue'}}>{pag.cliente}</a>
//        </div>
  
//        <div className="inform">
//          <span>Cliente {pag.cliente}</span>
//          <span>ValorPago {pag.valorPago}</span>
//          <span>dataPagament {pag.dataPagament}</span>
//          <span>metodoPagament {pag.metodoPagament}</span>
//        </div>
//      </li>
//     ))}
//   </ul>
//  </div>
//   <Footer/>
//  </div>
// )
// }
// export default Pagamentos

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../../config/auth"
// import Header from "../../components/Header/Header"
// import Footer from "../../components/Footer/footer"
// import "./pagamentos.css"

// const Pagamentos = () => {
//   const [pagamentos, setPagamentos] = useState([])
//   const navigate = useNavigate() 

//   const pegarPagamentos = async () => {
//     try {
//       await api.get("/pagamento").then(data => {
//         if (data.mensagem === "Unauthorization") return navigate("/login")
//         console.log(data.data)
//         setPagamentos(data.data.response)
//       })                                                                                               
//     } catch (error) {
//       console.log(error)                                                                                                
//     }
//   }

//   useEffect(() => {
//     pegarPagamentos()
//   }, [])

//   // This is sample data to match the image while maintaining your data structure
//   // You can remove this when your API returns data
//   const sampleData = [
//     {
//       id: 1,
//       status: "Elaboração",
//       documento: "POO01-02 Políticas de Uso",
//       responsaveis: "Suporte",
//       unidade: "MA - Matriz",
//       processo: "Suporte",
//       prazo: "15/10/2022"
//     },
//     {
//       id: 2,
//       status: "Elaboração",
//       documento: "POO01-03 Procedimento de condução de manutenções",
//       responsaveis: "Suporte",
//       unidade: "MA - Matriz",
//       processo: "Logística",
//       prazo: "30/10/2022"
//     },
//     {
//       id: 3,
//       status: "Elaboração",
//       documento: "POO02-03 Procedimento de atendimento",
//       responsaveis: "Suporte",
//       unidade: "Balneário Camboriú",
//       processo: "Suporte",
//       prazo: "14/12/2022"
//     },
//     {
//       id: 4,
//       status: "Elaboração",
//       documento: "POO005-003 Especificações",
//       responsaveis: "Suporte",
//       unidade: "Balneário Camboriú",
//       processo: "Suporte",
//       prazo: "01/09/2023"
//     }
//   ]

//   return (
//     <div>
//       <Header/>
//       <div className="pagamentos-container">
//         <table className="pagamentos-table">
//           <thead>
//             <tr>
//               <th className="status-column">Status</th>
//               <th>Pendência</th>
//               <th>Documento</th>
//               <th>Responsáveis</th>
//               <th>Unidade organizacional</th>
//               <th>Processo</th>
//               <th>Prazo</th>
//             </tr>
//           </thead>
//           <tbody>
//             {pagamentos.length > 0 ? (
//               pagamentos.map((pag) => (
//                 <tr key={pag.id}>
//                   <td className="status-column">
//                     <div className="status-indicator"></div>
//                   </td>
//                   <td>{pag.status || "Elaboração"}</td>
//                   <td>{pag.documento || pag.cliente}</td>
//                   <td>{pag.responsaveis || "Suporte"}</td>
//                   <td>{pag.unidade || "MA - Matriz"}</td>
//                   <td>{pag.processo || "Suporte"}</td>
//                   <td>{pag.prazo || pag.dataPagament}</td>
//                 </tr>
//               ))
//             ) : (
//               // Display sample data when API data is not available yet
//               sampleData.map((item) => (
//                 <tr key={item.id}>
//                   <td className="status-column">
//                     <div className="status-indicator"></div>
//                   </td>
//                   <td>{item.status}</td>
//                   <td>{item.documento}</td>
//                   <td>{item.responsaveis}</td>
//                   <td>{item.unidade}</td>
//                   <td>{item.processo}</td>
//                   <td>{item.prazo}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//       <Footer/>
//     </div>
//   )
// }
// export default Pagamentos

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../config/auth"
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/footer"
import "./pagamentos.css"

const Pagamentos = () => {
  const [pagamentos, setPagamentos] = useState([])
  const navigate = useNavigate() 

  const pegarPagamentos = async () => {
    try {
      await api.get("/pagamento").then(data => {
        if (data.mensagem === "Unauthorization") return navigate("/login")
        console.log(data.data)
        setPagamentos(data.data.response)
      })                                                                                             
    } catch (error) {
      console.log(error)                                                                                                
    }
  }

  useEffect(() => {
    pegarPagamentos()
  }, [])

  return (
    <div>
      <Header/>
      <div className="pagamentos-container">
        <table className="pagamentos-table">
          <thead>
            <tr>
              <th className="status-column">Status</th>
              <th>Cliente</th>
              <th>Valor Pago</th>
              <th>Data Pagamento</th>
              <th>Método Pagamento</th>
            </tr>
          </thead>
          <tbody>
            {pagamentos.length > 0 ? (
              pagamentos.map((pag, index) => (
                <tr key={pag.id}>
                  <td className="status-column">
                    <div className="status-indicator"></div>
                  </td>
                  <td>{pag.cliente}</td>
                  <td>{pag.valorPago}Kzs</td>
                  <td>{pag.dataPagament}</td>
                  <td>{pag.metodoPagament}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">Carregando dados de pagamentos...</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Footer/>
    </div>
  )
}

export default Pagamentos