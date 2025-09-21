import "./adminColeta.css"
import { Add, Clear, Delete, Edit, Remove, Search} from '@mui/icons-material'
import {api} from "../../../config/auth"
import { useState } from "react"
import { useNavigate} from "react-router-dom"
import dateTime from "../../../utils/time"
import Modal from "./modal/modal"
import Success from "../../../hook/message/Success"
import ModalAtualizar from "./modalAtualizar/modalAtualizar"
import Error from "../../../hook/message/error/Error"


const Admincoleta = ()=>{
const [dataInicial, setDataInicial] = useState("")
const [dataFinal, setDataFinal] = useState("")
const [idColeta, setIdColeta] = useState("")
const [coletas, setColetas] = useState([])
const [visibleModal, setVisibleModal] = useState(false)
const [visibleModalDelete, setVisibleModalDelete] = useState(false)
const [visibleModalSucess, setVisibleModalSucess] = useState(false)
const [visibleModalError, setVisibleModalError] = useState(false)
const [idColetaAtualizar, setIdColetaAtualizar] = useState("")
const [visibleModalput, setVisibleModalput] = useState(false)
const [message, setMessage] = useState("")

const navigate = useNavigate()

const searchColeta = async(e)=>{
e.preventDefault()
if(!dataFinal || !dataInicial){
  setMessage("Preenche o campo da data, é obrigatório!")
  return setVisibleModalError(true)
} 
await api.post("/search_coleta", {dataFinal, dataInicial}).then(data=>{
 if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
 setColetas(data.data)
console.log(data.data)
})
}

// id para pegar
const getIdColeta = async(e, id)=>{
  e.preventDefault()
  setIdColeta(id)
    setVisibleModalDelete(true)
  }
// id para atualizar
// para pegar simplesmenete o id
// pega o id da coleta clicada
  const getIdColetaAtualizar = async(e, id)=>{
    e.preventDefault()
    setIdColetaAtualizar(id)
    setVisibleModalput(true)
    }
    
    // metodo para deletar o id
    // para remover
const deleteColeta = async(e)=>{
  e.preventDefault()
  await api.delete(`/coleta/${idColeta}`).then(data=>{
   if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
   if (data.data.mensagem === "success") {
    setColetas(coletas.filter(c => c.id !== idColeta))
    setVisibleModalDelete(false)
    return setVisibleModalSucess(true)
  }
  })
  }

return(
<div className="admColeta">
  {
    visibleModalError && <Error message={message} 
    setVisible={setVisibleModalError}/>
  }
  {
    visibleModalSucess && <Success messagem={"Coleta deletada com Sucesso"} setVisible={setVisibleModalSucess}/>
  }
 <div className="contentColeta" style={{
  height: "500px"
 }}>

  <div className="btColeta">
   <button style={{background: 'green'}}
   onClick={()=>setVisibleModal(!visibleModal)}
   ><Add/></button>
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

    <button onClick={e=>searchColeta(e)} 
      style={{padding: '7px', borderRadius: '0px 4px 4px 0px', background: 'green',
       height: "40px", marginTop: "24px"}}>
      <Search style={{color: 'white'}}/>
    </button>
   </div>
 </div>
 </div>
 
  {
   coletas ? coletas.map(col=>(
  <div className="conteudoColeta" key={col.id}>
    <span style={{width: '60%'}}>{col.client}</span>
    <span>{dateTime(col.dataHora)}</span>
    <div style={{display: "flex", gap: '10px'}}>
    <button style={{padding: '4px'}} onClick={(e)=>getIdColetaAtualizar(e, col.id)}>
      <Edit/>
    </button>
   <button style={{padding: '4px', background: 'red'}} 
    onClick={(e)=>getIdColeta(e, col.id)}
    >
    <Delete/>
   </button>
   
  {
    visibleModalDelete && (
      <div className="modalDelete">
      <div className="contentDelete">
        <h4 style={{color: "red", alignSelf: "center"}}>Tens certeza que queres remover?</h4>
        <button onClick={(e)=>deleteColeta(e)}>Sim</button>
        <button style={{background: "#d8d8d8"}} onClick={()=> setVisibleModalDelete(false)}>Nao</button>
      </div>
     </div>
    )
  }
    </div>
  </div>
   ))
   :
   <h4>Nenhum Registo Encotrado com a 
    Data Informado, por favor Introduz outra data!</h4>
  }
 </div>
 {
  visibleModal && <Modal setVisible={setVisibleModal} visible={visibleModal} />
 }
 {
  visibleModalput && <ModalAtualizar setVisible={setVisibleModalput} visible={visibleModalput}id={idColetaAtualizar}/>
 }
</div>
)
}
export default Admincoleta