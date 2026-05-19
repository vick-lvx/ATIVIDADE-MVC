import conexao from '../../config/db.js'

const modelColaborador ={
    cadastrar: async (nome, idade, cidade, estado, bairro, nf, id_usuario) => {
        try {
            const resultado = await conexao.query("INSERT INTO colaborador (nome, idade, cidade, estado, bairro, nf, id_usuario) VALUES (?, ?, ?, ?, ?, ?, ?)", [nome, idade, cidade, estado, bairro, nf, id_usuario])
            return resultado
        } catch (erro) {
            throw erro
        }
    }

}

export default modelColaborador