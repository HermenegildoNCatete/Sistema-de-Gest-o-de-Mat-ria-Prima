import "./home.css"

function Home(){
   return(
    <>
      <div className="cards-container">
        <div className="card">
          <img src="test6.jpeg" alt="Card 1" />
          <h3> Tudo Sobre Coletas</h3>
          <p> Processo de obtenção de informações para análise, tomada
            de decisão ou pesquisa.</p>
        </div>
        <div className="card">
          <img src="test3.jpeg" alt="Card 2" />
          <h3> Relatorios Sistema</h3>
          <p> Relatórios são componentes essenciais em
            qualquer sistema de gestão, pois permitem o
            acompanhamento, análise e tomada de decisões.</p>
        </div>
        <div className="card">
          <img src="test2.jpeg" alt="Card 3" />
          <h3> Informacoes Gerais</h3>
          <p> Quantidade total de coletas.
            Número de motoristas cadastrados.
            Número de destinos
            Total de usuários internos.
            </p>
        </div>
      </div>
    </>
 )
}

export default Home

