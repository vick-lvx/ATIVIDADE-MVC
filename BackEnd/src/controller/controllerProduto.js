import modelProduto from "../model/modelProduto.js";

const controllerProduto = {
    cadastrar: async (req, res) => {
        const { nome, quantidade, valor, codigo } = req.body

        try {
            const [cadastro] = await modelProduto.cadastrar(nome, quantidade, valor, codigo)
            if (cadastro.affectedRows > 0) {
                console.log(cadastro)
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

    listar: async (req, res) => {
        try {
            const consulta = await modelProduto.listar()

            return res.status(200).json(consulta)
        } catch (erro) {
            return res.status(500).json({msg: "Erro no servidor"})
        }
    },

    listarPorId: async (req, res) => {
        const {id }= req.params

        try {
            const obj = await modelProduto.listarPorId(id)

            if (obj.length > 0) {
                return res.status(200).json(obj)
            }
            else {
                return res.status(404).json({ msg: "Objeto com o ID: " + id + " não existe" })
            }
        }
        catch (erro) {
            
            return res.status(500).json({ msg: "Erro no servidor" })
        }
    },
    pesquisarProduto: async (req,res) =>{
        try{
            const {nome} = req.query;

            if(!nome){
                return res.status(400).json({mensagem:'Informe um nome'})

            }

            const produtos = await modelProduto.pesquisarProdutos(nome);

            res.status(200).json(produtos);
        }
        catch(erro){
            console.log(erro);
            res.status(500).json({mensagem:'Erro ao pesquisar produtos'});
        }
    },

    atualizar: async (req, res) => {
        const { nome, quantidade, valor } = req.body 
        const { id } = req.params 

        try {
            if (!nome || !quantidade || !valor) {
                return res.status(400).json({ msg: "Todos os campos são obrigatórios" })
            }

            const [atualizar] = await modelProduto.atualizar(nome, quantidade, valor, id)
            if (atualizar.affectedRows > 0) {
                return res.status(200).json({ msg: "Atualizado com sucesso" })
            }
            else {
                return res.status(404).json({ msg: "Falha ao atualizar" })
            }

        } catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor" })
        }
    },

    deletar: async (req, res) => {
        const { id } = req.params

        try {
            const [deletar] = await modelProduto.deletar(id)

            if (deletar.affectedRows > 0) {
                return res.status(204).send() 
            } else {
                return res.status(404).json({ msg: "Falha ao deletar" })
            }
        } catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor" })
        }
    }
}

export default controllerProduto
