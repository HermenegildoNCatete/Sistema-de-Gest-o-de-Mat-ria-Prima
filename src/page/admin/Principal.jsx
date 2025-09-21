import {  useState } from "react"
import "./Principal.css"
import {Home, PaymentOutlined, Person, Print, RoomServiceOutlined, Task, Work} from "@mui/icons-material"
import { Link, Outlet, useNavigate } from "react-router-dom"
import {  CarTaxiFront, UserCog } from "lucide-react"
// import logo from "../../assets/ecoEsf.jpg"

const Principal = ()=>{
const [togger, setTogger] = useState(false)
const navigate = useNavigate()

function hendleclik(e) {

 e.preventDefault()
 const sidMenu = document.getElementById("sidMenu")
 setTogger(!togger)
 if(!togger)
 sidMenu.style.display = "block" 
else sidMenu.style.display = "none"                                                                              
}


function terminarSessao(e) {
   e.preventDefault()
   localStorage.removeItem("token")
   return navigate("/login", {replace: true})
}

return(
<main className="principal" style={{width: "100%" }}>
<div className="sidbar">

<div className="log" >
<img src="../../../public/ecoEsf.jpg" alt="logo" />
</div>
<ul >

<Link to="/admin" id="li_admin" style={{background: location.pathname == '/admin'? 'green': '', padding: "0px"}}>
<li className="li" style={{display: "flex", gap: "10px", alignItems: 'center'}}>
  <Home/> Página Inicial
</li>
</Link>

<Link to="admin_permissoes" 
style={{background: location.pathname.split("/")[2] == 'admin_permissoes'? 'green': '', padding: "0px"}}
id="li_permissao">
<li className="li" style={{display: "flex", gap: "10px", alignItems: 'center'}}>
  <UserCog/> Permissões
</li>
</Link>

<Link to={"admin_coleta"} id="li_coleta"
 style={{background: location.pathname.split("/")[2] == 'admin_coleta'? 'green': '', padding: "0px"}}
>
<li className="li" style={{display: "flex", gap: "10px", alignItems: 'center'}}>
 <Task/> Coletas
</li>
</Link>


<Link to="admin_destino" id="li_destino"
style={{background: location.pathname.split("/")[2] == 'admin_destino'? 'green': '', padding: "0px"}}
>
<li className="li" style={{display: "flex", gap: "10px", alignItems: 'center'}}>
  <RoomServiceOutlined/> Destino
</li>
</Link>

<Link to="admin_funcionario" id="li_funcionario"
style={{background: location.pathname.split("/")[2] == 'admin_funcionario'? 'green': '', padding: "0px"}}
>
<li className="li" style={{display: "flex", gap: "10px", alignItems: 'center'}}>
  <Work/> Funcionário
</li>
</Link>

<Link to="admin_motorista" id="li_motorista"
style={{background: location.pathname.split("/")[2] == 'admin_motorista'? 'green': '', padding: "0px"}}
>
<li className="li" style={{display: "flex", gap: "10px", alignItems: 'center'}}>
  <CarTaxiFront/> Motorista
</li>
</Link>

<Link to="admin_pagamento" id="li_pagamento"
style={{background: location.pathname.split("/")[2] == 'admin_pagamento'? 'green': '', padding: "0px"}}
>
<li className="li" style={{display: "flex", gap: "10px", alignItems: 'center'}}>
  <PaymentOutlined/> Pagamento
</li>
</Link>

<li className="li" id="sidLi" onClick={e=>hendleclik(e)}
style={{ paddingLeft: "0px", gap: "10px", cursor: "pointer"}}>

  <span style={{display: "flex", gap: "10px"}}><Print/> Relatórios</span>

<ul className="sidMenu" id="sidMenu"
  style={{display: location.pathname.split("/")[2] == 'relatorio_coleta' || location.pathname.split("/")[2] == 'relatorio_pagamento' || 
   
   location.pathname.split("/")[2] == 'relatorio_funcionario'? 'block': 'none'}}
>
   <Link to="relatorio_coleta"
   
      style={{display: "flex",background: location.pathname.split("/")[2] == 'relatorio_coleta'? 'green': '', padding: "6px"}}
   >
      <li
      >
         R. Coleta
      </li>
   </Link>

   <Link to="relatorio_pagamento"
   style={{background: location.pathname.split("/")[2] == 'relatorio_pagamento'? 'green': '', padding: "6px", display: "flex"}}
   >
      <li
      
      >
         R. Pagamento
      </li>
   </Link>
    <Link to="relatorio_funcionario"
      style={{display: "flex", background: location.pathname.split("/")[2] == 'relatorio_funcionario'? 'green': '', padding: "6px"}}
    >
      <li >
         R. Funcionário
      </li>
   </Link>
</ul>
</li>

</ul>
</div>

<div className="main">
   <div style={{width: '100%', height: "100%", background: 'rgb(0,0,0, 0.4)'}}>

<div className="navBar" style={{background: "#3FDA45"}}>
<ul style={{display: "flex", alignItems: "center", height: "100%", padding: "6px"}}>
<li>
<a href="/admin" style={{color: "#fff"}}>EcoSoluções</a>
</li>

<div style={{display: "flex", gap: "40px"}}>
   <Link onClick={(e)=> terminarSessao(e)}
   style={{background: "red", color: "#fff", borderRadius: "4px", padding: "4px"}}
   >Sair</Link>

   <li style={{padding:"4px",border: "1px solid #ddd", borderRadius: "50%", background: "#ddd"}}>
      <Person/>
   </li>
</div>

</ul>
</div>
<Outlet/>
   </div>
</div>
</main>
)
}
export default Principal
