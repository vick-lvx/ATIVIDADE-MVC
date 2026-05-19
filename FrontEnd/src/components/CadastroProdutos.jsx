import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CadastroProduto() {
  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [valor, setValor] = useState('');
  const [codigo, setCodigo] = useState('');

  const navegar = useNavigate();

  const handleEnviarFormulario = async (e) => {
    e.preventDefault();

    if (!nome || !quantidade || !valor || !codigo) {
      alert('Todos os campos devem ser preenchidos!');
      return;
    }

    try {

      const response = await axios.post('http://localhost:3001/produto', { nome, quantidade, valor, codigo })

      if (response.status === 201) {
        console.log('Resposta do servidor: Ok!')

        if (response.statusText === 'Created') {
          alert('Cadastro realizado com sucesso!')
          setNome(''), 
          setQuantidade(''),
          setValor(''),
          setCodigo('')
        } else {

          alert('Erro na realização do cadastro!')
        }

      } else {
        console.log('Resposta do servidor: Erro!')
      }

    } catch (error) {
      console.error('Erro no login: ', error)
    }
  };


  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2>CADASTRO DE PRODUTO</h2>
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
            <label>Quantidade:</label>
            <input
              type="number"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              required
              min="0"
            />   
          </div>

          <div>
            <label>Valor:</label>
            <input
              type="text"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Codigo do produto:</label>
            <input type="text" 
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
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

export default CadastroProduto;