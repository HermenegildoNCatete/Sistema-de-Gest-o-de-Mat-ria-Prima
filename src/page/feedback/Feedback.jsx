
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { api } from "../../config/auth.js";
import {Send} from '@mui/icons-material'
import "./feedback.css" 
import Footer from "../../components/Footer/footer"
import Header from "../../components/Header/Header"


const Feedback =()=>{
const socketInstance = useRef(); // criar referencia de qualquer componente (as mensagem escritas serao armazendas aqui)
const [messagem, setMessagem] = useState("");
const [message, setMessage] = useState([]);
const { id } = useParams(); // para pegar o id da pessoa a quem devemos conbversar
const [notifySms, setNotifySms] = useState([]); // para mensagem nao lidas, e uma variavel que mostra as sms nao lidas
const navigate = useNavigate()
const [paginacao, setPaginacao] = useState({})
const [skip] = useSearchParams()
const [userLogger, setUserLogger] = useState({})
const [userReceiver, setUserReceiver] = useState({})

// console.log(skip.get('skip'))

// userId = para pegar o usuario que esta logado 
const userId = sessionStorage.getItem("i$$$d-auth")

const bottonRef = useRef(); // que te manda na ultima sms
const url = import.meta.env.VITE_API_ENDPOINT_BACKAND;

async function hendleUserLogger(){
  await api.get(`/usuario/${userId}`).then(data=>{
    setUserLogger(data.data)
  })
}
async function hendleUserReceiver(){
  await api.get(`/usuario/${id}`).then(data=>{
    setUserReceiver(data.data)
  })
}
useEffect(()=>{
  hendleUserReceiver()
  hendleUserLogger()
},[])
// Metodo
useEffect(() => { // conectar o nosso soket io back e front 
  socketInstance.current = io(`${url}`);
}, []);
useEffect(() => { // para mandar o id do usuario que esta logado
  socketInstance.current.emit("connected", userId );
}, []);

useEffect(() => { // para pegar todoas as sms, para mostrar as sms enviadas 
  getMensage();
}, [skip.get('skip') || skip]);

// Pegar todas as sms 
const getMensage = async () => {
  await api
    .get(`pegar_mensagens/${id}?skip=${skip.get('skip')}`)
    .then((data) => {
      if (data.data.mensagem === "Usuario Nao autorizado") {
        navigate("/login");
        return;
      }
      
      console.log(data.data)
      const dados = data.data.response.filter( // filtrar sms, todas as sms seram lidas 
        (m) =>
          m.lida === false &&
          m.sendId !== userId
      );
      dados.map(async (m) => {
        await api.put(`/mensagem_lida/${m.id}`, {
          mensagemLida: true,
        });

        // socket.emit("notifyMessage", notify);
      });
      setPaginacao(data.data.paginacao)
      setMessage(data.data.response);
    })
    .catch((err) => console.log(err));
};
//
const receberMensagem =()=>{
  socketInstance.current.on("messageReceived", data=>{
    setMessage([...message, data])
  })
}
useEffect(()=>{
receberMensagem()
}, [message])

// Para enviar a sms 
async function hendleSubmitEnviada(e) {
  e.preventDefault();

  const Mensage = { // um objeto onde estao todos os campos da sms 
    sendId:userId,
    receiveId: id,
    mensagem: messagem,
  };
  await api
    .post("/feedback", {
      sendId: userId,
      receiveId: id,
      mensagem: messagem,

    })
    .then((data) => {
      if (data.data === "Usuario Nao autorizado") {
        navigate("/login");
        return;
      }
      // const notify = {
      //   sendId: sessionStorage.getItem("id"),
      //   receiveId: id,
      //   type: 1,
      //   contactId: contact.get("contact"),
      // };
      socketInstance.current.emit("sendMessege", Mensage); //sendMessege=> nome do canal envia a sms no caminho sendMensagem
      //Mensage => o elemento que esta a armazer os dados da mensagem
      // socket.emit("notifyMessage", notify);
      setMessage([...message, data.data]); // na varia que esta a armazer todas as sms
      setMessagem("");
    })
    .catch((err) => console.log(err));
}

function queryNext(take, skip){

  return Number(take) + Number(skip)
}
function queryPrev(take, skip){

  return  Number(skip) - Number(take)
}

return(
<>
  <Header/>

<form onSubmit={e=>hendleSubmitEnviada(e)} className="form">
      
      <div
      className="divmessage"
      >
        <textarea
       
        type="text"
        value={messagem}
        onChange={(e) =>  setMessagem(e.target.value)}
        placeholder="Type a message"
        required
      />
      {
        messagem && <button 
        style={{background: "transparent", position: "absolute", width: "20px",
          top: "30px", right: "10px", border: "none"}}
        type="submit"><Send style={{color: 'green'}}/></button>
      }
      </div>
       
     
</form>

<div className="messages">
      <div className="users">
        <div style={{display: "flex", justifyContent: "start", alignItems: "center", gap:"20px"}}>     
        <img src="../../../../public/user1.jpg" alt="" className="userimage"/>
          <span style={{fontStyle: "normal"}}>{userLogger?.nome}</span>
        </div>
        <div style={{display: "flex", justifyContent: "start", alignItems: "center", gap:"20px"}}>     
        <img src="../../../../public/user1.jpg" alt="" className="userimage"/>
          <span style={{fontStyle: "normal"}}>{userReceiver?.nome}</span>
        </div>
      </div>

      <div className="allmessage">
      {
        // se pagin anterior for igual que true mostre isso 
        paginacao?.paginaAnterior === true && 
        <Link to={`/feedback/${id}?skip=${queryPrev(paginacao?.take,paginacao?.skip)}`}> Anterior </Link>
      }


      {message.map((d, i)=>(
       <div className="conteudoMensage" key={d.id}>
         {
          d.sendId === userId? // se sendId for igual userId
          <div className="sender" key={d.id}><p key={i}>{d.mensagem}</p></div>
          : // se nao mostre     
          <div className="receive" key={d.id}><p key={i}>{d.mensagem}</p></div> // isso aqui  
        }
       </div>
      ))} 
      
      {
        // se pagin anterior for igual que true mostre isso 
        paginacao?.paginaProxima === true && 
        <Link to={`/feedback/${id}?skip=${queryNext(paginacao?.take,paginacao?.skip)}`}> Proximo</Link>
      }
      </div>

       </div>



  <Footer/>
</>
)
}

export default Feedback
