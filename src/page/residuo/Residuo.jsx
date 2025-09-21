import { useEffect, useState } from "react"
import { api } from "../../config/auth"
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/footer"
import "./Residuo.css"

const Residuos = () => {
  const [residuos, setResiduos] = useState([])

  const carregarResiduos = async () => {
    try {
      const response = await api.get("/residuo")
      console.log(response.data)
      setResiduos(response.data.response)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    carregarResiduos()
  }, [])

  return (
    <div>
      <Header />
      <div className="mostrar-residuo">
        <ul>
          {residuos.map(residuo => (
            <li key={residuo.id}>
              <div className="box-residuo">
                <h3>{residuo.nome}</h3>
                <div className="info-residuo">
                  <span><strong>Classificação:</strong> {residuo.clasFiccao}</span>
                  <span><strong>Descrição:</strong> {residuo.descricao}</span>
                  <span><strong>Requisto Coleta:</strong> {residuo.requistColta}</span>
                  <span><strong>Destino:</strong> {residuo.fk_localDestino}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </div>
  )
}

export default Residuos