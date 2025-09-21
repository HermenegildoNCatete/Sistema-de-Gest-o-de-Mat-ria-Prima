import { ErrorOutlined } from "@mui/icons-material"
import "./error.css"


const Error = ({message, setVisible})=>{
  
setTimeout(() => {
       setVisible(false)                                                                                             
}, 2000);
return(
  <div className="error">
     <div className="error_conteudo">
        <ErrorOutlined style={{color: "red", width: "40px", height: "40px"}}/>
        <h4 style={{display: "flex",color: "red", alignSelf: "center", textAlign: "center"}}>{message}</h4>
     </div>
  </div>
)
}

export default Error