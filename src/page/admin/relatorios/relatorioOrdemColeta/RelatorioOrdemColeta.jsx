import { useEffect, useRef, useState } from "react"
import "./relatorioOrdemColeta.css"
import { api } from "../../../../config/auth"
import Footer from "../../../../components/Footer/footer"
import Header from "../../../../components/Header/Header"
import html2pdf from 'html2pdf.js';
import dateTime from "../../../../utils/time"

function RelatorioOrdemColeta(){
const [dados, setDados] = useState([])
const [dataInicio, setDataInicio] = useState('')
const [dataFim, setDataFim] = useState('')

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

async function relatorioOrdemColeta(e) {
  e.preventDefault()
  if( !dataInicio || !dataFim) return alert('Preenche os campos datas!')
 try {
    await api.post("/relatorio_coleta", {
      dataFim, dataInicio
    })
    .then(data=>{
        setDados(data.data)

        console.log(data.data)
    })    
 } catch (error) {
    console.log(error)                                                                                          
 }
}

return(
  <div style={{display: "flex", flexDirection: "column", width: "100%", height: "100vh",
    overflowY: "auto", overflowX: "hidden", background: "#a2a9c7", paddingTop: "20px"
  }}>

    <form onSubmit={e => relatorioOrdemColeta(e)}
    style={{display: "flex", width: "90%",color: "#000",
       alignSelf: "center", justifyContent: "center", gap: "30px"}}>

      <div style={{display: "flex", flexDirection: "column", width: "300px",color: "#fff",
       alignSelf: "center", justifyContent: "center"}}
      
      >
        <label htmlFor="dataI">Data Inicial</label>
        <input type="date" value={dataInicio}
          onChange={e => setDataInicio(e.target.value)} 
          style={{marginBottom: "20px", height: '40px'}}
        />

        <label htmlFor="dataF"  >Data Final</label>
        <input type="date" 
          onChange={e => setDataFim(e.target.value)}
          value={dataFim}
          style={{height: '40px'}}
        />
      </div>

      <button style={{marginTop: "20px", height: '40px'}} type="submit">Buscar</button>
    </form>
    {
      dados.length > 0 &&
        <>
          <div className="relatorioOrdemColeta" ref={printRef}>

          <table>
            <thead>
              <tr>
                <th colSpan={8} style={{textAlign: "center"}}>
                  Relatorio de Ordem de Coletas no periódo de {dataInicio} à {dataFim}
                </th>
              </tr>
              <tr>
                <th>Nº</th>
                <th>Cliente</th>
                <th>Valor</th>
                <th>Data horas</th>
                <th>Endereco</th>
                <th>Tipo de Resideo</th>
                <th>qtd</th>
                <th>F. Responsavel</th>
              </tr>
            </thead>
            <tbody>
            {
              dados.map((d, i )=> (
                <tr key={d?.id}>
                  <td>{i + 1}</td>
                  <td>{d?.client}</td>
                  <td>{d?.tarifServico?.pagamento?.valorPago}</td>
                  <td>{dateTime(d?.dataHora)}</td>
                  <td>{d?.enderecoColet}</td>
                  <td>{d?.tipoResiduo}</td>
                  <td>{d?.quantEstimada}</td>
                  <td>{d?.funcionario?.nome}</td>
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
    }
  </div>
)
}

export default RelatorioOrdemColeta
