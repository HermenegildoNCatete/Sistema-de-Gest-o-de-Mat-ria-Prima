import {BrowserRouter, Route, Routes} from 'react-router-dom'
import App from '../App'
import Login from '../components/login/login'
import Cadastro from '../components/Cadastro/cadastro'
import Coletas from '../page/coletas/Coletas'
import CadastrarColeta from '../page/coletas/cadastrarColeta'
import CadastrarDestino from '../page/destino/CadastrarDestino'
import Destinos from '../page/destino/destino'
import Servicos from '../page/servico/servico'
import CadastrarServico from '../page/servico/cadastrarServico'
import CadastrarVeiculos from '../page/veiculos/CadastrarVeiculos'
import Veiculos from '../page/veiculos/Veiculos'
import CadastrarFuncionario from '../page/funcionario/CadastrarFuncionario'
import Funcionarios from '../page/funcionario/funcionario'
import CadastrarResiduo from '../page/residuo/CadastrarResiduo'
import CadastrarPagamentos from '../page/pagamentos/CadastrarPagamentos'
import Pagamentos from '../page/pagamentos/Pagamentos'
import CadastraRelatorio from '../page/Relatorio/CadastrarRelatorio'
import Relatorios from '../page/Relatorio/Relatorio'
import CadastrarRotColta from '../page/RotaColeta/CadastrarRotaColeta'
import RotaColetas from '../page/RotaColeta/RotaColeta'
import CadastrarRole from '../page/Role/CadastrarRole'
import RelatorioOrdemColeta from '../page/admin/relatorios/relatorioOrdemColeta/RelatorioOrdemColeta'
import RelatorioPagamento from '../page/admin/relatorios/relatorioPagamento/RelatorioPagamento'
import ReltrioRotroColta from '../page/admin/relatorios/relatorioRoteiroColeta/RelatorioRoteiroColeta'
import RelatorioFrotaVeiculo from '../page/admin/relatorios/relatorioFrotaVeiculo/RelatorioFrotaVeiculo'
import RelatorioDestino from '../page/admin/relatorios/relatorioDestino/RelatorioDestino'
import RelatorioTarifa from '../page/admin/relatorios/relatorioTarifa/RelatorioTarifa'
import RelatorioFuncionario from '../page/admin/relatorios/relatorioFuncionario/RelatorioFuncionario'
import Feedback from '../page/feedback/Feedback'
import ListUser from '../page/feedback/listUser'
import Residuos from '../page/residuo/Residuo'
import Principal from '../page/admin/principal'
import Admincoleta from '../page/admin/coletas/AdmColeta'
import AdminDestino from '../page/admin/destino/AdminDestino'
import AdminFuncionario from '../page/admin/funcionarios/AdmFuncionario'
import AdminPagamento from '../page/admin/pagamentos/AdmPagamento'
import AdminMotorista from '../page/admin/motorista/AdmMotorista'
import AdminPermissoes from '../page/admin/Permissoes/AdmPermissoes'
import PermissaoUsuario from '../page/admin/Permissoes/AdionarPermissaoUsuario/permissaoUsuario'
import Coleta_venda from '../page/coleta_venda/coleta_venda'
import Confirmar_vendas from '../page/coleta_venda/Confirmar_venda'


const Routing = ()=>{
// este espaco e servervado para javascript
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<App/>} />

<Route path="/admin" element={<Principal/>}>
   <Route path='admin_coleta' element = {<Admincoleta/>}/>
   <Route path='admin_destino' element = {<AdminDestino/>}/>
   <Route path='admin_funcionario' element = {<AdminFuncionario/>}/>
   <Route path='admin_pagamento' element = {<AdminPagamento/>}/>
   <Route path='admin_motorista' element = {<AdminMotorista/>}/>
   <Route path= 'admin_permissoes' element = {<AdminPermissoes/>}/>
   <Route path= 'admin_permissaoUsuario' element = {<PermissaoUsuario/>}/>

   <Route path= 'relatorio_coleta' element = {<RelatorioOrdemColeta/>}/>
   <Route path='relatorio_pagamento' element={<RelatorioPagamento/>}/>
   <Route path='relatorio_funcionario' element={<RelatorioFuncionario/>}/>

</Route>

<Route
path="/login"
element={<Login/>}
/>

<Route path="/confirmar_venda/:id" element={<Confirmar_vendas/>}/>
<Route path="/cadastro" element={<Cadastro/>}/>
<Route path="/coleta_venda" element={<Coleta_venda/>}/>

<Route path="/coletas" element={<Coletas/>}/>

<Route path="/cadastrar_coleta" element={<CadastrarColeta/>}/>

<Route path="/cadastrar_destino" element={<CadastrarDestino/>}/>
<Route path="/destino" element={<Destinos/>}/>

<Route path="/servico" element={<Servicos/>}/>
<Route path="/cadastrar_servico" element={<CadastrarServico/>}/>

<Route path="/cadastrar_veiculos" element={<CadastrarVeiculos/>}/>
<Route path="/veiculos" element={<Veiculos/>}/>

<Route path="/cadastrar_funcionario" element={<CadastrarFuncionario/>}/>
<Route path="/funcionarios" element={<Funcionarios/>}/>

<Route path="/cadastrar_residuo" element={<CadastrarResiduo/>}/>
<Route path="/residuos" element={<Residuos/>}/>

<Route path="/cadastrar_pagamentos" element={<CadastrarPagamentos/>}/>
<Route path="/pagamentos" element={<Pagamentos/>}/>


<Route path="/cadastrar_relatorio" element={<CadastraRelatorio/>}/>
<Route path="/relatorios" element={<Relatorios/>}/>

<Route path="/cadastrar_rotColta" element={<CadastrarRotColta/>}/>
<Route path="/rotColta" element={<RotaColetas/>}/>

<Route path="/cadastrar_role" element={<CadastrarRole/>}/>


{/* Rotas para Relatorio */}

<Route path='/relatorio_ordem_coleta' element={<RelatorioOrdemColeta/>}/>

<Route path='/relatorio_roteiroColeta' element={<ReltrioRotroColta/>}/> {/*Esta rota nao mostra os dados cadastrados*/}


<Route path='/relatorio_veiculos' element={<RelatorioFrotaVeiculo/>}/>

<Route path='/relatorio_destino' element={<RelatorioDestino/>}/>

<Route path='/relatorio_tarifa' element={<RelatorioTarifa/>}/>



{/* Rotas para Feedback */}

<Route path='/feedback/:id' element={<Feedback/>}/>
<Route path='/chat' element={<ListUser/>}/>



<Route path='*' element={<h1>Rota nao Econtrada!</h1>}/>

</Routes>
</BrowserRouter>
)
}

export default Routing