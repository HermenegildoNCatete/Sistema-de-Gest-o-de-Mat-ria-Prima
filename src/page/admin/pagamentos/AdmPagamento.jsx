import "./adminPagamento.css"
import { Delete, Edit, Search} from '@mui/icons-material'
import {api} from "../../../config/auth"
import { useState } from "react"
import { useNavigate} from "react-router-dom"
import Modal from "./modal/modal"
import Success from "../../../hook/message/Success"
import ModalAtualizar from "./modalAtualizar/modalAtualizar"
import Error from "../../../hook/message/error/Error"


const AdminPagamento = ()=>{
const [dataInicial, setDataInicial] = useState("")
const [dataFinal, setDataFinal] = useState("")
const [idPagamento, setIdPagamento] = useState("")
const [pagamentos, setPagamentos] = useState([])
const [visibleModal, setVisibleModal] = useState(false)
const [visibleModalDelete, setVisibleModalDelete] = useState(false)
const [visibleModalSucess, setVisibleModalSucess] = useState(false)
const [visibleModalError, setVisibleModalError] = useState(false)
const [idPagamentoAtualizar, setIdPagamentoAtualizar] = useState("")
const [visibleModalput, setVisibleModalput] = useState(false)
const [message, setMessage] = useState("")

const navigate = useNavigate()

const searchPagamento = async(e)=>{
e.preventDefault()
if(!dataFinal || !dataInicial){
  setMessage("Preenche o campo da data, é obrigatório!")
  return setVisibleModalError(true)
} 
await api.post("/search_pagamento_admin", {dataFinal, dataInicial}).then(data=>{
 if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
  console.log(data.data)
 setPagamentos(data.data)
})
}

// id para pegar
const getIdPagamento = async(e, id)=>{
  e.preventDefault()
  setIdPagamento(id)
    setVisibleModalDelete(true)
  }
// id para atualizar
// para pegar simplesmenete o id
// pega o id da coleta clicada
  const getIdPagamentoAtualizar = async(e, id)=>{
    e.preventDefault()
    setIdPagamentoAtualizar(id)
    setVisibleModalput(true)
    }
    
    // metodo para deletar o id
    // para remover
const deletePagamento = async(e)=>{
  e.preventDefault()
  await api.delete(`/pagamento/${idPagamento}`).then(data=>{
   if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
   if (data.data.mensagem === "success") {
    setPagamentos(pagamentos.filter(p => p.id !== idPagamento))
    setVisibleModalDelete(false)
    return setVisibleModalSucess(true)
  }
  })
  }

return(
<div className="admPagamento">
  {
    visibleModalError && <Error message={message} 
    setVisible={setVisibleModalError}/>
  }
  {
    visibleModalSucess && <Success messagem={"Pagamento deletado com Sucesso"} setVisible={setVisibleModalSucess}/>
  }
 <div className="contentPagamento">

  <div className="btPagamento">
   <div></div>
   <div className="search">
   <div style={{display: 'flex', marginLeft: "10px", color: "#000"}}>
    <label htmlFor="dataI" style={{display: "flex", flexDirection: "column", marginRight: "10px"}}> 
      
      Data Inicial
      <input type="date" onChange={(e)=>setDataInicial(e.target.value)}
        style={{height: '40px', width: '300px', border: '1px solid #ddd'}}/>
   </label>

   <label htmlFor="dataFin" style={{display: "flex", flexDirection: "column"}}>
      Data Final
      <input type="date" onChange={(e)=>setDataFinal(e.target.value)}
      style={{height: '40px', width: '300px', border: '1px solid #ddd'}}/>
    </label>

    <button onClick={e=>searchPagamento(e)} 
      style={{padding: '7px', borderRadius: '0px 4px 4px 0px', background: 'green',
       height: "40px", marginTop: "24px"}}>
      <Search style={{color: 'white'}}/>
    </button>
   </div>
 </div>
 </div>
 
  {
   pagamentos.length>0 ? pagamentos.map(pag=>(
  <div className="conteudoPagamento" key={pag.id}>
    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
      <span style={{color: "green"}}>Valor</span>
    <span style={{width: '60%'}}>{pag?.valorPago}</span>
    </div>
    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
    <span style={{color: "green"}}>Forma P.</span>
    <span>{pag.metodoPagament}</span>
    </div>

    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
    <span style={{color: "green"}}>Estado</span>
    {
      pag.statusPagament === "Ativo" && 
      <span style={{padding: '4px', background: 'green', color: "#fff", borderRadius: "4px"}} >{pag.statusPagament}</span>
    }
    {
      pag.statusPagament === "Pendente" && 
      <span style={{padding: '4px', background: 'blue', color: "#fff", borderRadius: "4px"}} >
       {pag.statusPagament}</span>
    }
    {
      pag.statusPagament === "Cancelado" && 
      <span style={{padding: '4px', background: 'red',  color: "#fff", borderRadius: "4px"}} >
        {pag.statusPagament}</span>
    }
    </div>
    
    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
    <span style={{color: "green"}}>Opções</span>
    <div style={{display: "flex", gap: '10px'}}>
    <button style={{padding: '4px'}} onClick={(e)=>getIdPagamentoAtualizar(e, pag.id)}>
      <Edit/>
    </button>
   <button style={{padding: '4px', background: 'red'}} 
    onClick={(e)=>getIdPagamento(e, pag.id)}
    >
    <Delete/>
   </button>

   </div>
   
  {
    visibleModalDelete && (
      <div className="modalDeletePa">
      <div className="contentDeletePa">
        <h4 style={{color: "red", alignSelf: "center"}}>Tens certeza que queres remover?</h4>
        <button onClick={(e)=>deletePagamento(e)}>Sim</button>
        <button style={{background: "#d8d8d8"}} onClick={()=> setVisibleModalDelete(false)}>Nao</button>
      </div>
     </div>
    )
  }
    </div>
  </div>
   ))
   :
   <h4 style={{color: 'red', marginLeft: '10px'}}>Nenhum Registo Encotrado sobre pagamento, por favor Introduz outra data!</h4>
  }
 </div>
 {
  visibleModal && <Modal setVisible={setVisibleModal} visible={visibleModal} />
 }
 {
  visibleModalput && <ModalAtualizar setVisible={setVisibleModalput} visible={visibleModalput}id={idPagamentoAtualizar}/>
 }
</div>
)
}
export default AdminPagamento