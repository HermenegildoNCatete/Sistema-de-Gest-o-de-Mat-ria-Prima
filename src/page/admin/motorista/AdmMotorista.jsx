import "./adminMotorista.css"
import { Add, Clear, Delete, Edit, Remove, Search} from '@mui/icons-material'
import {api} from "../../../config/auth"
import { useEffect, useState } from "react"
import { useNavigate} from "react-router-dom"
import dateTime from "../../../utils/time"
import Modal from "./modal/modal"
import Success from "../../../hook/message/Success"
import ModalAtualizar from "./modalAtualizar/modalAtualizar"
import Error from "../../../hook/message/error/Error"

// disponibilidade, fk_funcionario
const AdminMotorista = ()=>{
const [dataMot, setDataMot] = useState("")
const [idMotorista, setIdMotorista] = useState("") // criado mesmo aqui no front and
const [disponibilidade, setDisponibilidade] = useState("")
const [fk_funcionario, setFk_funcionario] = useState("")
const [motoristas, setMotoristas] = useState([])

const [visibleModal, setVisibleModal] = useState(false)
const [visibleModalDelete, setVisibleModalDelete] = useState(false)
const [visibleModalSucess, setVisibleModalSucess] = useState(false)
const [visibleModalError, setVisibleModalError] = useState(false)
const [idMotoristaAtualizar, setIdMotoristaAtualizar] = useState("")
const [visibleModalput, setVisibleModalput] = useState(false)
const [message, setMessage] = useState("")

const navigate = useNavigate()

useEffect( ()=>{
  getMotorista()
},[])

const searchMotorista = async(e)=>{
e.preventDefault()
if(!dataMot){
  setMessage("Preenche o campo da data, é obrigatório!")
  return setVisibleModalError(true)
} 
await api.post("/search_motorista", {dataMot}).then(data=>{
 if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
  console.log(data.data)
})
}

// id para pegar do motorista, e um metodo criado apenas 
const getIdMotorista = async(e, id)=>{
  e.preventDefault()
  setIdMotorista(id)
    setVisibleModalDelete(true)
  }
// id para atualizar
// para pegar simplesmenete o id
// pega o id da coleta clicada
  const getIdMotoristaAtualizar = async(e, id)=>{
    e.preventDefault()
    setIdMotoristaAtualizar(id)
    setVisibleModalput(true)
    }
    
    // metodo para deletar o id
    // para remover
const deleteMotorista = async(e)=>{
  e.preventDefault()
  await api.delete(`/motorista/${idMotorista}`).then(data=>{
   if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
   if (data.data.mensagem === "success") {
    setMotoristas(motoristas.filter(p => p.id !== idMotorista)) 
    setVisibleModalDelete(false)
    return setVisibleModalSucess(true)
  }
  })
  }

  // metodo para pegar os funcionario
  // por causa do relacionamento que tem (fk_funcionario)
  // Para funcionar e preciso o UseEffect
   const getMotorista = async()=>{
      await api.get(`/motorista`).then(data=>{
       if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
        setMotoristas(data.data)
      })
      }  
return(
<div className="admMotorista">
  {
    visibleModalError && <Error message={message} 
    setVisible={setVisibleModalError}/>
  }
  {
    visibleModalSucess && <Success messagem={"Motorista deletado com Sucesso"} setVisible={setVisibleModalSucess}/>
  }
 <div className="contentMotorista">

  <div className="btMotorista">
   
   <button style={{background: 'green'}}
   onClick={()=>setVisibleModal(!visibleModal)}
   ><Add/></button>

 </div>
 
  {
   motoristas ? motoristas.map(mot=>(
  <div className="conteudoMotorista" key={mot.id}>
    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
      <span style={{color: "green"}}>Nome</span>
    <span style={{width: '60%'}}>{mot?.funcionario.nome}</span>
    </div>
    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
    <span style={{color: "green"}}>Disponibilidade</span>
    <span>{mot.disponibilidade}</span>
    </div>

    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
      <span style={{color: "green"}}>Turno</span>
      <span>{mot.funcionario.turno}</span>
    </div>
    
    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
    <span style={{color: "green"}}>Opções</span>
    <div style={{display: "flex", gap: '10px'}}>
    <button style={{padding: '4px'}} onClick={(e)=>getIdMotoristaAtualizar(e, mot.id)}>
      <Edit/>
    </button>
   <button style={{padding: '4px', background: 'red'}} 
    onClick={(e)=>getIdMotorista(e, mot.id)}
    >
    <Delete/>
   </button>

   </div>
   
  {
    visibleModalDelete && (
      <div className="modalDeleteMotorista">
      <div className="contentDeleteMotorista">
        <h4 style={{color: "red", alignSelf: "center"}}>Tens certeza que queres remover?</h4>
        <button onClick={(e)=>deleteMotorista(e)}>Sim</button>
        <button style={{background: "#d8d8d8"}} onClick={()=> setVisibleModalDelete(false)}>Nao</button>
      </div>
     </div>
    )
  }
    </div>
  </div>
   ))
   :
   <h4>Nenhum Registo Encotrado sobre pagamento, por favor Introduz outro pagamento!</h4>
  }
 </div>
 {
  visibleModal && <Modal setVisible={setVisibleModal} visible={visibleModal} />
 }
 {
  visibleModalput && <ModalAtualizar setVisible={setVisibleModalput} visible={visibleModalput}id={idMotoristaAtualizar}/>
 }
</div>
)
}
export default AdminMotorista