import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../css/cadastroUsuario.css'

function CadastroColaborador() {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');
  const [bairro, setBairro] = useState('');
  const [nf, setNf] = useState('');

  const id_usuario = localStorage.getItem('id_usuario')

  const navegar = useNavigate();

  const handleEnviarFormulario = async (e) => {
    e.preventDefault();

    if (!nome || !idade || !cidade || !estado || !bairro || !nf) {
      alert('Todos os campos devem ser preenchidos!');
      return;
    }

    try {

      const cadastro = await axios.post('http://localhost:3001/colaborador', { nome, idade, cidade, estado, bairro, nf, id_usuario })

      if (cadastro.status === 201) {
        alert('Cadastro realizado com sucesso!')
        setNome(''),
        setIdade(''),
        setCidade(''),
        setEstado('')
        setBairro('')
        setNf('')
      } else {

        alert('Erro na realização do cadastro!')
      }

    } catch (error) {
      console.log(error)
      console.error('Erro no login: ', error)
    }
  };


  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2>CADASTRO DE COLABORADOR</h2>
        <form onSubmit={handleEnviarFormulario}>
          <div>
            <label>Nome:</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Idade:</label>
            <input
              type="number"
              value={idade}
              onChange={(e) => setIdade(e.target.value)}
              required
              min="0"
            />
          </div>

          <div>
            <label>Cidade:</label>
            <input
              type="text"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Estado:</label>
            <input type="text"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Bairro:</label>
            <input type="text"
              value={bairro}
              onChange={(e) => setBairro(e.target.value)}
              required
            />
          </div>

          <div>
            <label>NF:</label>
            <input type="text"
              value={nf}
              onChange={(e) => setNf(e.target.value)}
              required
            />
          </div>


          <button type="submit">Cadastrar</button>
        </form>

        <div>
          <button onClick={() => navegar('/home')}>Voltar</button>
        </div>
      </div>
    </div>
  );
}

export default CadastroColaborador;