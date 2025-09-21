import "./adminPermissoes.css"
import { Add, Clear, Delete, Edit, Remove, Search} from '@mui/icons-material'
import {api} from "../../../config/auth"
import { useEffect, useState } from "react"
import { Link, Outlet, useNavigate} from "react-router-dom"
import dateTime from "../../../utils/time"
import Modal from "./modal/modal"
import Success from "../../../hook/message/Success"
import ModalAtualizar from "./modalAtualizar/modalAtualizar"
import Error from "../../../hook/message/error/Error"
import ModalPermissao from "./AdionarPermissaoUsuario/modal/modal"

// disponibilidade, fk_funcionario
const AdminPermissoes = ()=>{
const [idMotorista, setIdMotorista] = useState("") // criado mesmo aqui no front and
const [funcionario, setFuncionario] = useState("")
const [motoristas, setMotoristas] = useState("")

const [visibleModal, setVisibleModal] = useState(false)
const [visibleModalDelete, setVisibleModalDelete] = useState(false)
const [visibleModalSucess, setVisibleModalSucess] = useState(false)
const [visibleModalError, setVisibleModalError] = useState(false)
const [idMotoristaAtualizar, setIdMotoristaAtualizar] = useState("")
const [visibleModalput, setVisibleModalput] = useState(false)
const [visibleModalPermissao, setVisiblePermissao] = useState(false)
const [message, setMessage] = useState("")

const navigate = useNavigate()

useEffect( ()=>{
  getFuncionario()
},[])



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
    setMotoristas(idMotorista.filter(p => p.id !== idMotorista)) // Nao entendi
    setVisibleModalDelete(false)
    return setVisibleModalSucess(true)
  }
  })
  }

  // metodo para pegar os funcionario
  // por causa do relacionamento que tem (fk_funcionario)
  // Para funcionar e preciso o UseEffect
   const getFuncionario = async()=>{
      await api.get(`/funcionario`).then(data=>{
       if(data.data.mensagem === "Usuario Nao autorizado") return navigate("/login")
        setFuncionario(data.data)
      })
      }
      
  function abrirModalPermissao(e) {
    e.preventDefault()
    setVisiblePermissao(true)
  }
return(
<div className="admMotorista">
  {
    visibleModalPermissao && <ModalPermissao setVisible={setVisiblePermissao} visible={visibleModalPermissao}/>
  }
  {
    visibleModalError && <Error message={message} 
    setVisible={setVisibleModalError}/>
  }
  {
    visibleModalSucess && <Success messagem={"Motorista deletado com Sucesso"} setVisible={setVisibleModalSucess}/>
  }
 <div className="contentPermissao">

  <div className="btMotorista">
   
   <button style={{background: 'green', height: `40px` }}
   onClick={()=>setVisibleModal(!visibleModal)}
   ><Add/></button>

   <button 
   style={{
    background: 'orange', padding: `7px`, 
    borderRadius: `4px`, height: `40px`, color: `white`
  }}
  onClick={(e)=>abrirModalPermissao(e)}
   >
    Adicionar Permissao
   </button>

   <div className="searchMotorista">
   
 </div>
 </div>
<div id="outletHidden">

</div>
 
  {
   motoristas ? motoristas.map(mot=>(
  <div className="conteudoMotorista" key={mot.id}>
    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
      <span style={{color: "green"}}>Valor</span>
    <span style={{width: '60%'}}>{mot?.valorPago}</span>
    </div>
    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
    <span style={{color: "green"}}>Forma P.</span>
    <span>{mot.metodoPagament}</span>
    </div>

    <div style={{display: "flex", flexDirection: "column", gap: "7px"}}>
    <span style={{color: "green"}}>Estado</span>
    {
      mot.statusPagament === "Ativo" && 
      <span style={{padding: '4px', background: 'green', color: "#fff", borderRadius: "4px"}} >{pag.statusPagament}</span>
    }
    {
      mot.statusPagament === "Pendente" && 
      <span style={{padding: '4px', background: 'blue', color: "#fff", borderRadius: "4px"}} >
       {mot.statusPagament}</span>
    }
    {
      mot.statusPagament === "Cancelado" && 
      <span style={{padding: '4px', background: 'red',  color: "#fff", borderRadius: "4px"}} >
        {mot.statusPagament}</span>
    }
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
   <h4 id="hidden">Nenhum Registo Encotrado sobre pagamento, por favor Introduz outro pagamento!</h4>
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
export default AdminPermissoes