import "./coleta_venda.css"
import { Add, Clear, Delete, Edit, Remove, Search} from '@mui/icons-material'
import { useState } from "react"
import { replace, useNavigate} from "react-router-dom"
import { api } from "../../config/auth"
import Error from "../../hook/message/error/Error"
import Success from "../../hook/message/Success"
import Header from "../../components/Header/Header"
import { FormControl, FormLabel, MenuItem, Select, TextField } from "@mui/material"



const Coleta_venda = ()=>{
  const [client, setClient] = useState("")
  const [enderecoColet, setEnderecoColet] = useState("")
  const [tipoResiduo, setTipoResiduo] = useState("")
  const [quantEstimada, setQuantEstimada] = useState("")

  const [taxaAdcions, setTaxaAdcions] = useState(0)
  const [statusPagament, setStatusPagament] = useState("")
  const [precoQuilgm, setPrecoQuilgm] = useState(0)
  const [metodoPagament, setMetodoPagament] = useState("")
  const [valorPago, setValorPago] = useState(0)

  const [visibleSucess, setVisibleSucess] = useState(false)

  const [visibleError, setVisibleError] = useState(false)
  const navigate = useNavigate()
  const [mensagem, setMensagem] = useState({type: "", sms: ""})

  const cadastrarColetas = async(e)=>{
  e.preventDefault()
  if(!precoQuilgm || !taxaAdcions || !valorPago || !metodoPagament ||
    !statusPagament || !client || !enderecoColet || !tipoResiduo || !quantEstimada) {
      setMensagem("Todos os Campos São Obrigatório!")
      setVisibleError(true)
      return
    }
  const response = await api.post("/tarifa", {
    precoQuilgm, taxaAdcions
  }) 

  if(response.data.mensagem === "Unauthorization") return navigate("/login", {replace: true})

  if(response.data.mensagem === "success"){
    await api.post("/pagamento", {
      valorPago,
      metodoPagament,
      statusPagament,
      fk_tarifa: response.data.response.id
      }).then( async(d)=>{
       
        await api.post("/coleta", {
          client, enderecoColet, tipoResiduo, quantEstimada, fk_tarifa: response.data.response.id
          }).then(data=>{
          
          if(data.data.mensagem === "Unauthorization") return navigate("/login", {replace: true})
          
          if(data.data.mensagem === "error") return setMensagem({type: "error", sms: "Erro ao criar Coletas"})
          
          if(data.data.mensagem === "success") {
            navigate(`/confirmar_venda/${data.data.response.id}`, {replace: true})
          }
          
          }).catch(error=>setMensagem({type: "error", sms: "erro ao criar Coletas"}))
      }).catch(error=> console.log(error))
    
      }
    }

return(
  <div className="venda_coleta">
    <Header/>

    {
      visibleError && <Error message={mensagem} setVisible={setVisibleError}/>
    }
    {
    visibleSucess && <Success messagem={"Coleta Criada com sucesso!"} setVisible={setVisibleSucess}/>
    }
    <div style={{width: "100%", height: "100vh", overflow: "auto"}}>
      <form onSubmit={(e)=>cadastrarColetas(e)} 
        style={{display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        gap: "20px", overflow: 'auto'}}>
      
          {mensagem.type === "sucesso"? <p style={{color: 'green'}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}

          <div style={{
            background: "#fff", width: "60%", display: "flex", justifyContent: "center",
            alignItems: "center", flexDirection: "column", marginBottom: "40px", borderRadius: "4px"
            }}>
            <div style={{display: "flex", flexDirection: "column", justifyContent: "center",
              alignItems: "start", width: "98%", gap: "10px", marginTop: "30px"
              }}>
              <h4 style={{color: "green"}}>Dados de Venda</h4>
              <hr style={{color: "#000", width: "100%"}}/>
              
               <label htmlFor="cliete">Cliente</label>
      <input className="input" required 
      value={client}onChange={(e)=>setClient(e.target.value)}/>

      <label htmlFor="enderco">Endereço Colta</label>
      <input className="input" required 
      value={enderecoColet}onChange={(e)=>setEnderecoColet(e.target.value)}/>

      <label htmlFor="qtd">Quantidade Estimada</label>
      <input className="input" required type="number" 
      value={quantEstimada}onChange={(e)=>setQuantEstimada(e.target.value)}/>
       
          <label htmlFor="tipoResduo"> Tipo de Residuo</label>
          <select onChange={(e)=>setTipoResiduo(e.target.value)}>
            <option value={"Plástico"}>Plástico</option>
            <option value={"Papel e Papelão"}>Papel e Papelão</option>
            <option value={"Vidro"}>Vidro</option>
            <option value={"Metais"}>Metais</option>
            <option value={"Tecidos(têxtis)"}>Tecidos têxtis</option>
          </select>
       </div>

       <div style={{display: "flex", flexDirection: "column", justifyContent: "center",
        alignItems: "start", width: "98%", border: "1px solid #ddd", padding: "10px", gap: "10px" 
        }}>
        <h4 style={{color: "green"}}>Dados de Pagamento</h4>
        
      <label htmlFor="valor">Valor pago</label>
      <input className="input" type='number' required  
      value={valorPago}onChange={(e)=>setValorPago(e.target.value)}/>

      <label htmlFor="preco">Preço por quilograma</label>
      <input className="input" type='number' required value={precoQuilgm}onChange={(e)=>setPrecoQuilgm(e.target.value)}/>

      <label htmlFor="taxa">Taxa Adicional</label>
      <input className="input" required value={taxaAdcions}onChange={(e)=>setTaxaAdcions(e.target.value)}/>

      
          <label htmlFor="Status">Método de Pagamento</label>
          <select onChange={(e)=>setMetodoPagament(e.target.value)} >
            <option value={"Físico"}>Físico</option>
            <option value={"Cartão"}>Cartão</option>
          </select>

      {/* <FormControl fullWidth > */}
          <label htmlFor="Statuso" style={{color: "#000"}}>Estado de pagamento</label>
          <select onChange={(e)=>setStatusPagament(e.target.value)}
          >
            <option value={"Ativo"}>Ativo</option>
            <option value={"Pendente"}>Pendente</option>
            <option value={"Cancelado"}>Cancelado</option>
          </select>
        {/* </FormControl> */}
        
      
            </div>
              <button onClick={(e)=> cadastrarColetas(e)} 
              style={{background: "green", marginBottom: "10px", marginTop: "20px"}}>Salvar</button>
          </div>

      </form>
      
    </div>
  </div>
)
}
export default Coleta_venda