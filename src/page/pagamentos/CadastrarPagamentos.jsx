// import { useEffect, useState } from "react"
// import { api } from "../../config/auth"
// import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
// import Footer from "../../components/Footer/footer"
// import Header from "../../components/Header/Header"

// const CadastrarPagamentos = ()=>{
// const [cliente, setCliente] = useState("")
// const [valorPago, setValorPago] = useState("")
// const [metodoPagament, setMetodoPagament] = useState("")
// const [statusPagament, setStatusPagament] = useState("")

// const [func, setFunc] = useState([])

// const pegarFunc =async()=>{
// await api.get('/funcionario').then(data=>{
// setFunc(data.data)
// })
// }
// useEffect(()=>{
// pegarFunc()
// }, [])

// const hendlePagamentos =async(e)=>{
//  e.preventDefault()
//  try {
//      await api.post("/pagamento", {
//       cliente, 
//       valorPago,
//       metodoPagament,
//       statusPagament
//      }).then(data=>{
//   console.log(data.data)
//   if(data.data.mensagem === 'success') return alert("Veiculo criado com Sucesso")
//      })                                                                                          
//  } catch (error) {
//      console.log("error")                                                                                               
//  }
// }
//  return(
// <div>
//     <Header/>
//     <div className="pagamento">
//  <form onSubmit={e=>hendlePagamentos(e)}>
//    <TextField className="input" required label="cliente" value={cliente}onChange={(e)=>setCliente(e.target.value)}/>
//    <TextField className="input" required label="valorPago" value={valorPago}onChange={(e)=>setValorPago(e.target.value)}/>
//   <TextField className="input" required label="metodoPagament" value={metodoPagament}onChange={(e)=>setMetodoPagament(e.target.value)}/>
  
//    <FormControl>
//     <FormLabel htmlFor="Status">status</FormLabel>
//     <Select onChange={(e)=>setStatusPagament(e.target.value)} label="Status">
//     <MenuItem value={"Ativo"}>Pago</MenuItem>
//     <MenuItem value={"pendente"}>Pendente</MenuItem>
//     <MenuItem value={"Nao Pago"}>Nao Pago</MenuItem>
//     </Select>
//    </FormControl >

   
//     <button type="submit">Cadastar Pagamentos</button>
//  </form>
// </div>
//     <Footer/>
// </div>
//  )
//   }
//   export default CadastrarPagamentos

import { useEffect, useState } from "react"
import { api } from "../../config/auth"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import './CadastrarPagamentos.css'

const CadastrarPagamentos = ()=>{
const [cliente, setCliente] = useState("")
const [valorPago, setValorPago] = useState("")
const [metodoPagament, setMetodoPagament] = useState("")
const [statusPagament, setStatusPagament] = useState("")

const [func, setFunc] = useState([])

const pegarFunc =async()=>{
await api.get('/funcionario').then(data=>{
setFunc(data.data)
})
}
useEffect(()=>{
pegarFunc()
}, [])

const hendlePagamentos =async(e)=>{
 e.preventDefault()
 try {
     await api.post("/pagamento", {
      cliente, 
      valorPago,
      metodoPagament,
      statusPagament
     }).then(data=>{
  console.log(data.data)
  if(data.data.mensagem === 'success') return alert("Pagamento feito com Sucesso")
     })                                                                                          
 } catch (error) {
     console.log("error")                                                                                               
 }
}
 return(
<div>
    <Header/>
    <div className="pagamento">
 <form onSubmit={e=>hendlePagamentos(e)} className="formPagam">
   <h2>Cadastrar Pagamentos</h2>
   <TextField className="input" required label="Cliente" value={cliente}onChange={(e)=>setCliente(e.target.value)}/>
   <TextField className="input" required label="Valor Pago" type="number" value={valorPago}onChange={(e)=>setValorPago(e.target.value)}/>
 
  <FormControl className="formContPagam">
    <FormLabel htmlFor="metodoPagament">Forma de Pagamento</FormLabel>
    <Select onChange={(e)=>setMetodoPagament(e.target.value)} label="metodoPagament">
    <MenuItem value={"Físico"}>Físico</MenuItem>
    <MenuItem value={"Cartão"}>Cartão</MenuItem>
    </Select>
   </FormControl >

   <FormControl className="formContPagam">
    <FormLabel htmlFor="Status">Status</FormLabel>
    <Select onChange={(e)=>setStatusPagament(e.target.value)} label="Status">
    <MenuItem value={"Ativo"}>Pago</MenuItem>
    <MenuItem value={"pendente"}>Pendente</MenuItem>
    <MenuItem value={"Não Pago"}>Nao Pago</MenuItem>
    </Select>
   </FormControl > 
    <button className="btnPagam" type="submit">Cadastar Pagamentos</button>
 </form>
</div>
    <Footer/>
</div>
 )
  }
  export default CadastrarPagamentos
