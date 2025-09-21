import { useState } from "react"
import {useNavigate} from "react-router-dom"
import { api } from "../../config/auth"
import { TextField } from "@mui/material";
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"
import "./CadastrarRole.css"

const CadastrarRole =()=>{
const [nome, setNome] = useState("");
const [mensagem, setMensagem] = useState(""); 
const navigate = useNavigate();
 

const hendleRoles =async(e)=>{
 
e.preventDefault()

    await api.get("/role", {
   nome
   
    }).then(data=>{
      console.log(data.data)
    if(data.mensagem === "Unauthorization") return navigate("/login")
     
    if(data.mensagem === 'success') return setMensagem({type: "success", sms: "Sucesso ao cadastrar role"})
    if(data.data.mensagem === 'error') return setMensagem({type: "error", sms: "Erro ao cadastrar role"})
}).catch(error=>setMensagem({type: "error", sms: "erro ao criar role"}))
}                 
return(
<div>
  <Header/>
  <div className="role">
     <form className="formRole" onSubmit={(e)=>hendleRoles(e)}>
          {mensagem.type === "success"? <p style={{color:"green"}}>{mensagem.sms}</p>: <p style={{color: 'red'}}>{mensagem.sms}</p>}                                                                                          
          
          <TextField className="input" required label="Nome" value={nome}onChange={(e)=>setNome(e.target.value)}/>
         <button type="submit" className="btnRole">Cadastrar Role</button>
     </form>
  
</div>
  <Footer/>
</div>
)
}

export default CadastrarRole