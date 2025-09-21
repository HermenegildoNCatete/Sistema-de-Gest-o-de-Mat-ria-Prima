import "./adminDestino.css"
import { Add, Clear, Delete, Edit, Remove, Search} from '@mui/icons-material'
import {api} from "../../../config/auth"
import { useEffect, useState } from "react"
import { useNavigate} from "react-router-dom"
import dateTime from "../../../utils/time"
import Modal from "./modal/modal"
import Success from "../../../hook/message/Success"
import ModalAtualizar from "./modalAtualizar/modalAtualizar"
import Error from "../../../hook/message/error/Error"
import { FormControl, FormLabel, MenuItem, Select } from "@mui/material"



const adminDestino = ()=>{
const [fk_motorista, setFk_motorista] = useState("") // elemento a ser procuradoou usado
const [idDestino, setIdDestino] = useState("")
const [destino, setDestino] = useState([]) // os dados que vou pegar no back
const [motoristas, setMotoristas] = useState([]) // dados vindo do back
const [visibleModal, setVisibleModal] = useState(false)
const [visibleModalDelete, setVisibleModalDelete] = useState(false)
const [visibleModalSucess, setVisibleModalSucess] = useState(false)
const [idDestinoAtualizar, setIdDestinoAtualizar] = useState("")
const [visibleModalput, setVisibleModalput] = useState(false)
const [visibleModalError, setVisibleModalError] = useState(false)
const [message, setMessage] = useState("")


const navigate = useNavigate()

useEffect(()=>{
getMotorista()
}, [])

const searchDestino = async(e)=>{
e.preventDefault()
if(!fk_motorista){
  setMessage("Selecione o motorista, o campo é obrigatório!")
  return setVisibleModalError(true)
} 
await api.post("/search_destino", {fk_motorista}).then(data=>{
 if(data.data?.mensagem === "Usuario Nao autorizado") return navigate("/login")
 setDestino(data.data)
console.log(data.data)
})
}

// id para pegar
const getIdDestino = async(e, id)=>{
  e.preventDefault()
  setIdDestino(id)
  console.log(id)
    setVisibleModalDelete(true)
  }
// id para atualizar
// para pegar simplesmenete o id
// pega o id da coleta clicada
  const getIdDestinoAtualizar = async(e, id)=>{
    e.preventDefault()
    setIdDestinoAtualizar(id)
    console.log(id)
    setVisibleModalput(true)
    }
    
    // metodo para deletar o id
    // para remover
const deleteDestino = async(e)=>{
  e.preventDefault()
  await api.delete(`/destino/${idDestino}`).then(data=>{
   if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
   if (data.data.mensagem === "success") {
    setDestino({
      nomeLocal: "", endereco: "", capacidade: ""
    })
    setVisibleModalDelete(false)
    return setVisibleModalSucess(true)
  }
  })
  }

  const getMotorista = async()=>{
    await api.get(`/motorista`).then(data=>{
     if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
      setMotoristas(data.data)
    })
    }  

return(
<div className="admDestino">
  {
    visibleModalError && <Error message={message} 
    setVisible={setVisibleModalError}/>
  }
  {
    visibleModalSucess && <Success messagem={"Destino deletada com Sucesso"} setVisible={setVisibleModalSucess}/>
  }
 <div className="contentDestino">

  <div className="btDestino">
   <button style={{background: 'green'}}
   onClick={()=>setVisibleModal(!visibleModal)}
   ><Add/></button>
   <div className="search" style={{display: 'flex', marginTop: '10px'}}>

      <select onChange={(e)=>setFk_motorista(e.target.value)} label="Motorista" 
      value={fk_motorista}
      style={{width: '300px'}}>
        <option value="Selecione">Selecione o Motorista</option>
        
        {
          motoristas.map(f=>(
          <option value={f.id} key={f.id}>{f.funcionario.nome}</option>
          ))
        }
        
      </select>

   <button onClick={e=>searchDestino(e)} 
     style={{padding: '7px', borderRadius: '0px 4px 4px 0px', background: 'green'}}>
     <Search style={{color: 'white'}}/>
   </button>
 </div>
 </div>
 
  {
    // resultado da pesquisa
   destino.length > 0? 
    destino.map(d =>(
      <div className="conteudoDestino" key={d.id}>
    <span style={{width: '60%'}}>Destino: <strong>{d.nomeLocal}</strong></span>
    <span>Qtd: <strong>{d.qt}</strong></span>
    <span>T. Resíduos: <strong>{d.tipoResiduo}</strong></span>
    <div style={{display: "flex", gap: '10px'}}>
    <button style={{padding: '4px'}} onClick={(e)=>getIdDestinoAtualizar(e, d.id)}>
      <Edit/>
    </button>
   <button style={{padding: '4px', background: 'red'}} 
    onClick={(e)=>getIdDestino(e, d.id)}
    >
    <Delete/>
   </button>
   
  {
    visibleModalDelete && (
      <div className="modalDelete">
      <div className="contentDelete">
        <h4 style={{color: "red", alignSelf: "center"}}>Tens certeza que queres remover?</h4>
        <button onClick={(e)=>deleteDestino(e)}>Sim</button>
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
  visibleModalput && <ModalAtualizar setVisible={setVisibleModalput} visible={visibleModalput}id={idDestinoAtualizar}/>
 }
</div>
)
}
export default adminDestino