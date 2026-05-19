import express from 'express'
import controllerRaiz from  '../controller/controllerRoot.js'
import controllerUsuario from '../controller/controllerUsuario.js'
import controllerProduto from '../controller/controllerProduto.js'
import controllerColaborador from '../controller/controllerColaborador.js'


const router = express.Router()

//Rota raiz
router.get('/', controllerRaiz.raiz)

//Rotas do usuário
router.post('/usuario', controllerUsuario.cadastrar)
router.post('/login', controllerUsuario.login)

//Rotas para produto
router.get('/api/produto/:id', controllerProduto.listarPorId)
router.get('/api/produto', controllerProduto.listar)
router.post('/produto', controllerProduto.cadastrar)
router.get('/produto/pesquisar', controllerProduto.pesquisarProduto)
router.put('/produto/:id', controllerProduto.atualizar)
router.delete('/produto/:id', controllerProduto.deletar)


//Rotas do colaborador
router.post('/colaborador', controllerColaborador.cadastrar)

export default router

//JWT - JSON WEB TOKEN
//AUTENTICAÇÃO E AUTORIZAÇÃO

//HEADER, PAYLOD, SIGNATURE
//HS256
//RS256
