import { useEffect, useRef, useState } from "react"
import "./confirmar_venda.css"
import { api } from "../../config/auth"
import { useNavigate, useParams } from "react-router-dom"
import html2pdf from "html2pdf.js"
import dateTime from "../../utils/time"
import QrCode from "qrcode"


const Confirmar_vendas = ()=>{

const [dados, setDados] = useState({})
const {id} = useParams()
const navigate = useNavigate()


const gerarPDF = async(e) => {
  e.preventDefault()

  const conteudoQr = `Cliente: ${dados.client}\nTipo Residuos ${dados.tipoResiduo}\nQtd: ${dados.quantEstimada}`
  const qrBase64 = await QrCode.toDataURL(conteudoQr)

  const htmlString = `
    <div style="width:100mm; font-size:12pt;padding:5mm;">
       <span style="color: #000;"><strong>Soluções EcoEsfera</strong></span>
       <br>
       <span style="color: #000;"><strong>Bairro Zorro-Rua da UJES</strong></span>
       <br>
       <span style="color: #000;"><strong>NIF: 002928382MO024 - Tel: 938472837</strong></span>
       <br>
       <span style="color: #000;"><strong>-------------------------------------------------</strong></span>
       <h4 style="color: #000;"><strong>Nome do Cliente: ${dados.client} </strong></h4>
       <br>
       <h4 style="color:#000;">Tipo de Resíduos</h4>
       <br>
       <span style="color: #000;"><strong>Tipo: ${dados.tipoResiduo} </strong></span>
       <br>
       <span style="color: #000;"><strong>Quantidade: ${dados.quantEstimada} </strong></span>
       <br>
       <span style="color: #000;"><strong>endereço: ${dados.enderecoColet} </strong></span>
       <br>
       <span style="color: #000;"><strong>-------------------------------------------------</strong></span>
       <br>
       <span style="color: #000;"><strong>Preço/Quilogramas: ${dados.tarifServico.precoQuilgm} Kz</strong></span>
       <br>
       <span style="color: #000;"><strong>Taxa adicional: ${dados.tarifServico.taxaAdcions}Kz </strong></span>
       <br>
       <span style="color: #000;"><strong>Valor a Pagar: ${dados.tarifServico.pagamento.valorPago}Kz </strong></span>
       <br>
       <span style="color: #000;"><strong>Forma de Pagamento: ${dados.tarifServico.pagamento.metodoPagament} </strong></span>
       <br>
       <span style="color: #000;"><strong>Estado de Pagamento: ${dados.tarifServico.pagamento.statusPagament}</strong></span>
       <br>

       <span style="color: #000;"><strong>-------------------------------------------------</strong></span>
       <br>
       <span style="color: #000;"><strong>data: ${dateTime(dados.dataHora)}</strong></span>
       <br>
       <img src="${qrBase64}" alt="Qr Cod" width: "80/>
    </div>
  `

  const opt = {
    margin: 0,
    filename: 'comprovativo.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: [100, 190], orientation: 'portrait' },
  };
  html2pdf().set(opt).from(htmlString).outputPdf('dataurlnewwindow');
};

useEffect(()=>{
   
   const getColeta = async() =>{
        api.get(`/coleta/${id}`).then(data=>{
           if(data.data === "Unauthorization") return navigate("/login",{replace: true})
           setDados(data.data)
           console.log(data.data)
        })
   }
   getColeta()
},[])

const cancelar_venda = async() =>{
  api.delete(`/coleta/${id}`).then(data=>{
      if(data.data === "Unauthorization") return navigate("/login",{replace: true})
      
      if(data.data.mensagem == "success")
        return navigate("/coleta_venda",{replace: true})

  })
}


return(
     <div className="confirmar_venda">
        <div style={{width: "90%"}}>
          <table>
           <thead>
             <tr>
               <th>Nome do Cliente</th>
               <th>Estado de Pagamento</th>
               <th>Forma de Pagamento</th>
               <th>Qtd</th>
               <th>Taxa Adicional</th>
               <th>Valor Total</th>
             </tr>
           </thead>
           <tbody>
             <tr>
              <td>{dados?.client}</td>
              <td>{dados?.tarifServico?.pagamento?.statusPagament}</td>
              <td>{dados?.tarifServico?.pagamento?.metodoPagament}</td>
              <td>{dados?.quantEstimada}</td>
              <td>{dados?.tarifServico?.taxaAdcions}</td>
              <td>{dados?.tarifServico?.pagamento?.valorPago}</td>
             </tr>
           </tbody>
          </table>
        </div>

        <div style={{display: "flex", gap: "20px"}}>
          <button onClick={ e => gerarPDF(e)} style={{marginTop: "20px"}}>Imprimir</button>
          <button onClick={ e => cancelar_venda(e)} style={{marginTop: "20px", background: "red"}}>Cancelar</button>
        </div>
     </div>
)
}

export default Confirmar_vendas