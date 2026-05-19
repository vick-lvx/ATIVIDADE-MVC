import express from 'express'
import conexao from '../config/db.js'
import routers from './rotas/routers.js'
import verificarToken from './middlewares/token.js'
import sweggeerUi from 'swagger-ui-express';
import YAML from 'yamljs'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors()) //Biblioteca para permitir a comunicação http de servidores externos (web)

const swaggerDocument = YAML.load('./src/swagger.yaml');

//Swagger
app.use('/docs', sweggeerUi.serve, sweggeerUi.setup(swaggerDocument));
app.use('/api', verificarToken);
app.use('/',routers);

conexao.query("select 1")
.then(()=>{
    console.log("Sucesso")
    app.listen(3001, ()=>{
        console.log('Swagger disponível em:');
        console.log('http://localhost:3001/docs')

        console.log('servidor rodando em');
        console.log('http://localhost:3001')
    })
})

.catch(erro => console.log("falha na conexão\n" + erro))