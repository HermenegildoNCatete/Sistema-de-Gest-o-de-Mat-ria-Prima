import "./adminFuncionario.css"
import { Add, Clear, Delete, Edit, Remove, Search} from '@mui/icons-material'
import {api} from "../../../config/auth"
import { useState } from "react"
import { useNavigate} from "react-router-dom"
import dateTime from "../../../utils/time"
import Modal from "./modal/modal"
import Success from "../../../hook/message/Success"
import ModalAtualizar from "./modalAtualizar/modalAtualizar"
import Error from "../../../hook/message/error/Error"


const AdminFuncionario = ()=>{
const [nomeFuncionario, setNomeFuncionario] = useState("")
const [idFuncionario, setIdFuncionario] = useState("")
const [funcionarios, setFuncionarios] = useState([])
const [visibleModal, setVisibleModal] = useState(false)
const [visibleModalDelete, setVisibleModalDelete] = useState(false)
const [visibleModalSucess, setVisibleModalSucess] = useState(false)
const [visibleModalError, setVisibleModalError] = useState(false)
const [idFuncionroAtualizar, setIdFuncionroAtualizar] = useState("")
const [visibleModalput, setVisibleModalput] = useState(false)
const [message, setMessage] = useState("")

const navigate = useNavigate()

const searchFuncionario = async(e)=>{
e.preventDefault()
if(!nomeFuncionario){
  setMessage("Preenche o campo da data, é obrigatório!")
  return setVisibleModalError(true)
} 

await api.post("/search_funcionario", {nomeFuncionario}).then(data=>{
 if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
 setFuncionarios(data.data)
 console.log(data.data)
})
}

// id para pegar
const getIdFuncionario = async(e, id)=>{
  e.preventDefault()
  setIdFuncionario(id)
    setVisibleModalDelete(true)
  }
// id para atualizar
// para pegar simplesmenete o id
// pega o id da coleta clicada
  const getIdFuncionarios = async(e, id)=>{
    e.preventDefault()
    setIdFuncionroAtualizar(id)
    setVisibleModalput(true)
    }
    
    // metodo para deletar o id
    // para remover
const deleteFuncionario = async(e)=>{
  e.preventDefault()
  await api.delete(`/funcionario/${idFuncionario}`).then(data=>{
   if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
   if (data.data.mensagem === "success") {
    setFuncionarios(funcionarios.filter(f => f.id !== idFuncionario))
    setVisibleModalDelete(false)
    return setVisibleModalSucess(true)
  }
  })
  }

return(
<div className="admFuncion">
  {
    visibleModalError && <Error message={message} 
    setVisible={setVisibleModalError}/>
  }
  {
    visibleModalSucess && <Success messagem={"Funcionario deletado com Sucesso"} setVisible={setVisibleModalSucess}/>
  }
 <div className="contentFuncion">

  <div className="btFuncion">
   <button style={{background: 'green'}}
   onClick={()=>setVisibleModal(!visibleModal)}
   ><Add/></button>
   <div className="search">
    
   <input type="search" placeholder="Digite o nome do funcionário" onChange={(e)=>setNomeFuncionario(e.target.value)} label="Funcionarios" 
      value={nomeFuncionario}
      style={{width: '300px', height: '39px', border: '1px solid #ddd'}}/>

   <button onClick={e=>searchFuncionario(e)} 
     style={{padding: '7px', borderRadius: '0px 4px 4px 0px', background: 'green'}}>
     <Search style={{color: 'white'}}/>
   </button>
 </div>
 </div>
 
  {
   funcionarios ? funcionarios.map(fun=>(
  <div className="conteudoFuncion" key={fun.id}>
    <span style={{width: '60%'}}>{fun.nome}</span>
    <span>{fun.status}</span>
    <div style={{display: "flex", gap: '10px'}}>
    <button style={{padding: '4px'}} onClick={(e)=>getIdFuncionarios (e, fun.id)}>
      {/* Nao entendi este getIdAtualizar */}
      <Edit/>
    </button>
   <button style={{padding: '4px', background: 'red'}} 
    onClick={(e)=>getIdFuncionario(e, fun.id)}
    >
    <Delete/>
   </button>
   
  {
    visibleModalDelete && (
      <div className="modalDeleteFun">
      <div className="contentDeleteFun">
        <h4 style={{color: "red", alignSelf: "center"}}>Tens certeza que queres remover?</h4>
        <button onClick={(e)=>deleteFuncionario(e)}>Sim</button>
        <button style={{background: "#d8d8d8"}} onClick={()=> setVisibleModalDelete(false)}>Nao</button>
      </div>
     </div>
    )
  }
    </div>
  </div>
   ))
   :
   <h4>Nenhum Registo Encotrado com os dados introduzidos,
    por favor Introduz outros dados!</h4>
  }
 </div>
 {
  visibleModal && <Modal setVisible={setVisibleModal} visible={visibleModal} />
 }
 {
  visibleModalput && <ModalAtualizar setVisible={setVisibleModalput} visible={visibleModalput}id={idFuncionroAtualizar}/>
 }
</div>
)
}
export default AdminFuncionario