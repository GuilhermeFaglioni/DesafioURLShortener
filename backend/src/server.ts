import express, { Request, Response } from 'express';
import cors from 'cors';
import routes from './routes';

const app = express();

// Configuração do CORS - permite requisições do frontend
app.use(cors({
    origin: 'http://localhost:5173', // URL do frontend Vite
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true
}));

// Middleware para parsing de JSON
app.use(express.json());

// Rota de health check
app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        message: 'Rodando...',
        timestamp: new Date()
    })
});

// Rotas da aplicação
app.use(routes);

// Inicia o servidor
app.listen(3000, () => {
    console.log('Server is running on port 3000');
    console.log('CORS enabled for http://localhost:5173');
});