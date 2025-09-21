import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../config/auth"
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/footer"
import "./Funcionario.css"

const Funcionarios =()=>{
const [funcionarios, setFuncionarios] = useState([])
const navigate = useNavigate()

const buscarFuncionarios = async()=>{
try {
    await api.get("funcionario").then(data=>{
    if(data.data.mensagem === 'Usuario Nao autorizado')
    return navigate("/login")
    console.log(data.data)
    setFuncionarios(data.data)
    })                                                                                                
} catch (error) {
          console.log(error)                                                                                          
}
}
useEffect(()=>{
buscarFuncionarios()
}, [])

return(
<div>
  <Header/>
<div className="funcion">
 <ul>
  {funcionarios.map(func=>(
     <li key={func.id}>

      <div className="opcoes">
        <a href="#" style={{color: '#fff'}}>{func.nome}</a>
      </div>
      
      <div className="inform">
       <span>nome: {func.nome}</span>
       <span>funcao: {func.funcao}</span>
       <span>turno: {func.turno}</span>
       <span>contacto: {func.contacto}</span>
       <span>status: {func.status}</span>

      </div>
     </li>
  ))}
 </ul>
</div>
<Footer/>
</div>
)
}
export default Funcionarios