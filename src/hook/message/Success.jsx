import { Check, CheckBox, CheckBoxOutlined, CheckCircle } from "@mui/icons-material"
import "./success.css"
import { useEffect } from "react"

const Success = ({messagem, setVisible})=>{

useEffect(()=>{
setTimeout(() => {
      setVisible(false)                                                                                              
}, 2000);
},[])
return(
<>
<div className="overlayMessage"></div>
<div className="success">
  <CheckCircle style={{color: "green", width: "50px", height: "50px"}}/>
  <h4 style={{color: "green"}}>{messagem}</h4>
</div>
</>
)
}

export default Success