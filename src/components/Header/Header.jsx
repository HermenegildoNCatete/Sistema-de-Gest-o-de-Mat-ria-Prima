import { Message } from '@mui/icons-material';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import "./header.css"
import { useEffect, useState } from 'react';
import { api } from '../../config/auth';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
  const [user, setUser] = useState({})
  const userId = sessionStorage.getItem('i$$$d-auth')
  const navigate = useNavigate()

  useEffect(()=>{
    console.log(userId)
    async function getUser() {
      
      api.get(`/usuario/${userId}`).then(data => {
        if(data.data.mensagem == 'Unauthorization') navigate("/login", {replace: true})
        setUser(data.data)
      })
      
    }
    getUser()
  },[])

  function terminarSessao(e) {
    e.preventDefault()
    localStorage.removeItem("token")
    return navigate("/login", {replace: true})
  }
  return (
    <div className='navbar' style={{display: user?.roleUsuario?.length > 0 ? 'none': 'flex'}}>
      {[false,].map((expand) => (
        <Navbar key={expand} expand={expand} className=" mb-3 " style={{background: "#3FDA45", padding: "20px"}}>
          <Container fluid>

            {/* {
              user?.roleUsuario?.length == 0 &&
                <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
            } */}
            <div className='logotipo'><Navbar.Brand href="/" style={{color: "#fff"}}>EcoSolucoes{expand}</Navbar.Brand>
            </div>
            <div>
              <Link to={"/coleta_venda"} 
              style={{background: "#fff", color: "green", borderRadius: "4px", padding: "4px"}}
              >Cadastrar Resíduos</Link>
            </div>
            <div>
              <Link onClick={(e)=> terminarSessao(e)}
              style={{background: "red", color: "#fff", borderRadius: "4px", padding: "4px"}}
              >Sair</Link>
            </div>
            {/* <Nav.Link href='/chat'
            ><Message style={{color: '#fff'}}/> 
            </Nav.Link> */}

           
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="start"
            >
              <Offcanvas.Header closeButton style={{width: "100%",background: "#3FDA45"}}>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`} 
                >
                  Menu
                </Offcanvas.Title>

              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  <Nav.Link href="/">Home</Nav.Link>
                  <Nav.Link href="/coleta_venda">Compra coletas</Nav.Link>
                  <Nav.Link href="/servico">Servicos</Nav.Link>
                  <Nav.Link href="/veiculos">Veiculos</Nav.Link>
                  <Nav.Link href="/pagamentos">Pagamentos</Nav.Link>
                  <Nav.Link href="/funcionarios">Funcionario</Nav.Link>
                  <Nav.Link href="/relatorios">Relatorios</Nav.Link>
                  <Nav.Link href="/rotColta">Rotas Coletas</Nav.Link>
                  <Nav.Link href="/destino">Destino</Nav.Link>
                  <Nav.Link href="#">Sobre</Nav.Link>
                  
                </Nav>
                
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
      ))}
    </div>
  );
}

export default Header;