import modelUsuario from "../model/modelUsuario.js"

const controllerUsuario = {

    //ROTA PARA CADASTRAR 
    cadastrar: async (req, res) => {
        const { nome, idade, cidade, estado, bairro, pais, email, senha, regra } = req.body

        try {
            const [cadastro] = await modelUsuario.cadastrar(nome, idade, cidade, estado, bairro, pais, email, senha, regra)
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

    },

    login: async (req, res) => {
        const { email, senha } = req.body

        console.log(req.body);
        
        try {
            const validar = await modelUsuario.validarLogin(email, senha)
            console.log(validar)

            if (!validar) {
                console.log(validar)
                return res.status(401).json({ msg: "Falha ao realizar o login" })
                
            } else {
                return res.status(200).json(validar)
            }

        } catch (erro) {
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" })
        }
    }
    
}

export default controllerUsuario