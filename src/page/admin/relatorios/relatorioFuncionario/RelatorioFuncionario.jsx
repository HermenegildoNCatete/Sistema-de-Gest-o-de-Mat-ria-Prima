import { useEffect, useRef, useState } from "react";
import { api } from "../../../../config/auth";
import Footer from "../../../../components/Footer/footer"
import Header from "../../../../components/Header/Header"
import  html2pdf  from "html2pdf.js";


const RelatorioFuncionario =()=>{ 
const [dados, setDados] = useState([]);

useEffect(()=>{
relatorioFuncionario()
}, [])

const printRef = useRef()


const gerarPDF = (e) => {
  e.preventDefault()
  const element = printRef.current;
  console.log(element)
  const opt = {
    margin: 0.5,
    filename: 'comprovativo.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
  };
  html2pdf().set(opt).from(element).outputPdf('dataurlnewwindow');
};

const relatorioFuncionario =async()=>{
try {
    await api.get("/relatorio_funcionario").then(data=>{
  setDados(data.data)
    })                                                                                                
} catch (error) {
     console.log(error)                                                                                               
}
}
return(
 <div style={{
  display: "flex", flexDirection: "column", alignItems: "center", width: "100%",
  height: "100vh", background: "#fff"
 }}>
 
  {
    dados.length > 0 && (
      <>
        <div className="relFuncion"
          style={{
          display: "flex", flexDirection: "column", alignItems: "center", width: "100%",
          background: "#fff"
          }}
          ref={printRef}
        >
          <table>
            <thead>
                <tr><th colSpan={6} style={{textAlign: "center"}}>Relatorio Funcionario</th></tr> 
                <tr><th>Nº</th>
                  <th>Nome</th>
                  <th>Turno</th>
                  <th>Contacto</th>
                  <th>Status</th>
                </tr>                                                                                         
            </thead>

            <tbody>
            {
            dados.map((f, i)=>(
                <tr key={f?.id}>
                  <td>{i + 1}</td>
                  <td>{f?.nome}</td>
                  <td>{f?.turno}</td>
                  <td>{f?.contacto}</td>
                  <td>{f?.status}</td>
                </tr>
            ))  
            }
            </tbody>
          </table>
        </div>

        <button onClick={e => gerarPDF(e)} 
          style={{width: "300px", marginTop: "20px", alignSelf: "center"}}
        >
          Imprimir
        </button>
      </>
    )
  }
        
 </div>
)
}
export default RelatorioFuncionario