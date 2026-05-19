import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../css/cadastroUsuario.css';

function CadastroProduto() {
  const [NOME, setNome] = useState('');
  const [QUANTIDADE, setQuantidade] = useState('');
  const [VALOR, setValor] = useState('');
  const [CODIGO, setCodigo] = useState('');
  const navegar = useNavigate();

  const handleEnviarFormulario = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:3001/produto', { NOME, QUANTIDADE, VALOR, CODIGO});
      if (response.status === 201) {
        alert('Cadastro realizado com sucesso')
        setNome('')
        setQuantidade('')
        setValor('')
        setCodigo('')
      }
    }
    catch (error) {
      console.error('Erro no cadastr0:', error);
    }

    if (!NOME || !QUANTIDADE || !VALOR || !CODIGO) {
      alert('Todos os campos devem ser preenchidos!');
      return;
    }

    const PRODUTO = {
      NOME,
      QUANTIDADE,
      VALOR,
      CODIGO,
    };

  }

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2>CADASTRO DE PRODUTOS</h2>
        <form onSubmit={handleEnviarFormulario}>
          <div>
            <label>Nome:</label>
            <input
              type="text"
              value={NOME}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Quantidade:</label>
            <input
              type="number"
              value={QUANTIDADE}
              onChange={(e) => setQuantidade(e.target.value)}
              required
              min="0"
            />
          </div>

           <div>
            <label>Valor:</label>
            <input
              type="number"
              value={VALOR}
              onChange={(e) => setValor(e.target.value)}
              required
              min="0"
            />
          </div>

          <div>
            <label>Código:</label>
            <input
              type="text"
              value={CODIGO}
              onChange={(e) => setCodigo(e.target.value)}
              required
            />
          </div>

          <button type="submit">Cadastrar</button>
        </form>

        <div>
          <button onClick={() => navegar('/login')}>Voltar</button>
        </div>
      </div>
    </div>
  );
}

export default CadastroProduto;