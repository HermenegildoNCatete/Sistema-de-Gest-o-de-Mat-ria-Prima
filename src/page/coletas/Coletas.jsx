
// import { useEffect, useState } from "react"
// import { api } from "../../config/auth"
// import { useNavigate } from "react-router-dom"
// import './coletas.css'


// const Coletas = ()=>{

// const [coletas, setColetas] = useState([])
// const navigate = useNavigate()

// const buscarColetas = async()=>{
// try {
// api.get("coleta").then(data=>{
// if (data.data.mensagem === 'Usuario Nao autorizado')

//   return navigate("/login")
//   console.log(data.data)
// setColetas(data.data) // porque
// })
// } catch (error) {
// console.log(error)
// }
// }
// useEffect(()=>{
// buscarColetas()
// }, [])
// return(

//   <div className="list-coletas" >

//       <div  style={{width: "100%", display: "flex", alignItems: "center", flexDirection: "column"}}>
//         <h2>Estado do Serviço</h2>
//         <table style={{width: "98%"}}>
//           <thead>
//             <tr>
//               <th>Nº</th>
//               <th>Tipo de Residuo</th>
//               <th>nome cliente</th>
//               <th>QT Estimado</th>
//               <th>Estado</th>
              
//             </tr>
//           </thead>
//           <tbody>
//           {coletas.map((colet, index)=>(
//             <tr key={colet.id}>
//               <td>{index + 1}</td>
//               <td>{colet.tipoResiduo}</td>
              
//               <td>{colet.client} </td>
//               <td>{colet.quantEstimada}</td>
//               {
//                 colet.status === 'ativo' && <td style={{color: "green"}}>{colet.status} </td>
//               }
//               {
//                 colet.status === 'cancelado' && <td style={{color: "red"}}>{colet.status} </td>
//               }
                
//             </tr>
//           ))}
//           </tbody>
//         </table>
//       </div>
//   </div>
  
// )
// }

// export default Coletas

import { useEffect, useState } from "react"
import { api } from "../../config/auth"
import { useNavigate } from "react-router-dom"
import './coletas.css'
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"

const Coletas = () => {
  const [coletas, setColetas] = useState([])
  const navigate = useNavigate()

  const buscarColetas = async () => {
    try {
      api.get("coleta").then(data => {
        if (data.data.mensagem === 'Usuario Nao autorizado')
          return navigate("/login")
        
        console.log(data.data)
        setColetas(data.data)
      })
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    buscarColetas()
  }, [])

  return (
   <div>
    <Header/>
    <div className="list-coletas">
        <h2>Informações Sobre Coltas</h2>
        <table className="coletas-table">
          <thead>
            <tr>
              <th>Nº</th>
              <th>Tipo de Resíduo</th>
              <th>nome cliente</th>
              <th>QT Estimado</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {coletas.map((colet, index) => (
              <tr key={colet.id}>
                <td>{index + 1}</td>
                <td>{colet.tipoResiduo}</td>
                <td>{colet.client}</td>
                <td>{colet.quantEstimada}</td>
                <td className={colet.status}>{colet.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
    <Footer/>
    </div>
  )
}

export default Coletas