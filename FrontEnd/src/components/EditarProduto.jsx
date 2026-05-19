import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../css/cadastroUsuario.css';
import { useEffect } from 'react';

function EditarProduto() {
  const { id } = useParams();
  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [valor, setValor] = useState('');


  useEffect(() => {
    async function getDados() {
      const res = await axios.get(`http://localhost:3001/produto/${id}`);
      setNome(res.data[0].nome);
      setQuantidade(res.data[0].quantidade);
      setValor(res.data[0].valor);
    }
    getDados();
  }, [id]);


  const navegar = useNavigate();

  const handleEnviarFormulario = async (e) => {
    e.preventDefault();

    if (!nome || !quantidade || !valor) {
      alert('Todos os campos devem ser preenchidos!');
      return;
    }
    try {
      const editarP = await axios.put(`http://localhost:3001/produto/${id}`, { nome, quantidade, valor });
      if (editarP) {
        alert('Atualizado com sucesso');
        setNome('');
        setQuantidade('');
        setValor('');

      } else {
        alert('Erro ao atualizar!');
      }

    } catch (error) {
      console.log(error)
      console.error("Erro", error)
      alert('Está errado')
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2>Editar produtos</h2>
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
              min="1"
            />
          </div>

          <div>
            <label>Valor:</label>
            <input
              type="number"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              required
            />
          </div>

          <button type="submit">Editar</button>
        </form>

        <div>
          <button onClick={() => navegar('/listar-produtos')}>Voltar</button>
        </div>
      </div>
    </div>
  );
}

export default EditarProduto;