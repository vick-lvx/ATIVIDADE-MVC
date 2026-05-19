import modelColaborador from "../model/modelColaborador.js"

const controllerColaborador = {
    cadastrar: async (req, res) => {
        const { nome, idade, cidade, estado, bairro, nf, id_usuario } = req.body

        try {
            const [cadastro] = await modelColaborador.cadastrar(nome, idade, cidade, estado, bairro, nf,id_usuario)
            if (cadastro.affectedRows > 0) {
                return res.status(201).json({ msg: "Cadastro realizado com sucesso" })
            }
            else {
                return res.status(500).json({ msg: "Falha ao cadastrar" })
            }
        } catch (erro) {
            if (erro.errno === 1062) {
                return res.status(409).json({ msg: "Valores duplicados" })
            }
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" })
        }
    }
}

export default controllerColaborador;
