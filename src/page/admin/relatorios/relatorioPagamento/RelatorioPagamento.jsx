import "./relatorioPagamento.css"
import { useEffect, useState } from "react"
import {CalendarMonthOutlined} from '@mui/icons-material'
import { api } from "../../../../config/auth"
import html2pdf from 'html2pdf.js';
import { useRef } from "react"



function RelatorioPagamento(){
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
    filename: 'Relatorio_pagamenrto.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
  };
  html2pdf().set(opt).from(element).outputPdf('dataurlnewwindow');
};

async function relatorioPagamento(e){
e.preventDefault()

try {
  await api.post('/search_pagamento', {
    dataFim, dataInicio
  }).then(data=>{
    console.log(data.data)
    setDados(data.data)
  })
} catch (error) {
        console.log(error)                                                                                            
}
}

return(
  <div className="relatorioPagamento">
    
    <div className="search" 
    style={{paddingTop: "40px", color: "#fff", display: 'flex', flexDirection: "column", width: "100%",
      alignItems: "center", justifyContent: "center", height: "170px", gap: "20px"
    }}>

      <label htmlFor="data_inicio">
        Data Inicio
        <input type="date" value={dataInicio} onChange={e => setDataInicio(e.target.value)}/>
      </label>
      <label htmlFor="data_fim">
        Data Fim
        <input type="date" value={dataFim} onChange={e => setDataFim(e.target.value)}/>
      </label>

      <button onClick={e => relatorioPagamento(e)} style={{marginBottom: "20px"}}>
        Buscar
      </button>
     
      
    </div>
    {
      dados.length > 0 && (
        <div
          style={{display: 'flex', flexDirection: "column", alignItems: "center",
            width: "100%", overflowY: "auto", paddingBottom: "30px", height: "100vh"
          }}
        >
          <button onClick={(e) => gerarPDF(e)} style={{width: "300px", marginTop: "40px"}}>
            Imprimir
          </button>
          <div className="tabela" ref={printRef}>
           
          <table>
            <thead>
              <tr>
                <th>Estado de Pagamento</th>
                <th>Valor Total</th>
              </tr>
            </thead>

            <tbody>
                  {
                    dados.map(p => (
                      <tr key={p.id}>
                        <td>Pagamento em estado: {p?.statusPagament}</td>
                        <td>{p?._sum?.valorPago}</td>
            
                      </tr>
                    ))
                  }
            </tbody>
          </table>
        </div>
        

        
        </div>
      )
    }
  </div>
)
}

export default RelatorioPagamento