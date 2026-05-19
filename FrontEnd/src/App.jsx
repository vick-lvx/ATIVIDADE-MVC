import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import Home from './components/Home.jsx';
import CadastroUsuario from './components/CadastroUsuario.jsx';
import ResetPassword from './components/ResetarSenha.jsx';
import CadastroProduto from './components/CadastroProdutos.jsx';
import ListarProdutos from './components/ListarProduto.jsx'
import EditarProduto from './components/EditarProduto.jsx';
import CadastroColaborador from './components/CadastroColaborador.jsx';

import Protegida from './components/protegida.jsx'
import RedefinirSenha from './components/ResetarSenha.jsx';

function App() {
  const token = sessionStorage.getItem("token");
  return (
    <Router>
      <Routes>
        <Route path='/' element={token ?<Navigate to="/home"/> :<Navigate to="/login"/> }/>

        {/* publicas */}
        <Route path="/login" element={<Login/>}/>
        <Route path="/resetar-senha" element={<RedefinirSenha/>}/>

        <Route path='/home' element={<Protegida regrasPermitidas={["admin", "usuario"]}> <Home/> </Protegida> } />
      </Routes>
    </Router>
  );
}

export default App;

 /*   <Route path='/home' element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<CadastroUsuario/>} />\
        <Route path="/produto" element={<CadastroProduto />} />\
        <Route path='/listar-produtos' element={<ListarProdutos/>}/>
        <Route path="/resetepassword" element={<ResetPassword/>} />
        <Route path="/editar-produto/:id" element={<EditarProduto/>} />
        <Route path="/colaborador" element={<CadastroColaborador/>} />  
        <Route path="*" element={<Login />} />*/
      