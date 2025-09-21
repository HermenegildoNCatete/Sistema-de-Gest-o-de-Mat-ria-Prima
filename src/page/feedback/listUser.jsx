import { useEffect } from "react"
import { api } from "../../config/auth"
import { useState } from "react"
import { Link } from "react-router-dom"
import "./listUser.css"
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/footer"

const ListUser =()=>{
const [usuarioLog, setUsaurioLogado] = useState({})
const [secretario , setSecretario] = useState({})
const [usuarios , setUsuarios] = useState([])

const pegarUserFeedback =async()=>{
try {
    await api.get("/usuario_logado").then(data=>{
    setUsaurioLogado(data.data)
    })
} catch (error) {
   console.log(error)                                                                                                 
}
}

const pegarUsuarios =async()=>{
    try {
        await api.get("/secretario").then(async(data)=>{
            const pegarMensagens = await api.get(`/pegar_conversa/${data.data?.user?.id}`)
            setUsuarios(pegarMensagens.data)
        setSecretario(data.data)
        })
    } catch (error) {
       console.log(error)                                                                                                 
    }
    }

useEffect(()=>{
 pegarUserFeedback()
 pegarUsuarios()
}, [])
return(
<div>
    <Header/>
    <div className="userChat">
 {
    usuarioLog?.funcionario?.funcao === secretario?.funcao? 
        (
            <div className="datauser">
                
               {
                <ul>
                    {usuarios.map(us=>(
                        <>
                        {
                            us.id === secretario.user.id?
                            <></>:
                            <div className="userChat1">
                            <img src="user1.jpg" alt="" />
                            <li key={us.id}>
                            <div style={{
                                display: "flex",
                                flexDirection: "column"
                            }}>
                            <Link to={`/feedback/${us?.id}?skip=${0}`}>{us?.nome}</Link>
                            <span style={{fontStyle: "normal"}}>mensagem</span>
                           </div>
                           </li>
                           </div>
                           }
                           </>
                    ))}
                </ul>
               }
         
            </div>
        ) 
    : 
    (
        
        <div className="datauser">
            <div className="userChat1">
            <img src="user1.jpg" alt="" />
            <div style={{
                                display: "flex",
                                flexDirection: "column"
                            }}>
                       
                            
                   <Link to={`/feedback/${secretario?.user?.id}?skip=${0}`}>{secretario?.user?.nome}</Link>
                   <span style={{fontStyle: "normal"}}>mensagem</span>
                </div>
            </div>
        </div>

    )  
 }
</div>
    <Footer/>
</div>
)
}
export default ListUser