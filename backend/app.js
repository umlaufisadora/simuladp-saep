
const express = require('express');
const cors = require('cors');
const connection = require('./db');

const server = express();

server.use(cors());
server.use(express.json());

// Rota para testar a API
server.get('/', (req, res) => {
    res.json({ message: 'API da Academia funcionando!' });
});

// Login
server.post('/login', (req, res) => {
    const { nome_completo, senha} = req.body;

    const sql = 'SELECT id, nome, login FROM alunos WHERE login = ? AND senha = SHA2(?,256)';

    connection.query(sql, [nome_completo, senha], (erro, resultados) => {
        if(erro) return res.status(500).json({sucesso : false, mensagem: erro.message});

        if (resultados.length == 0)
        {
            return res.json({sucesso: false, mensagem: 'Login ou senha inválidos.'});
        }

        res.json[({ sucesso: true, usuario: resultados[0]})];
    })
})

const PORT = 3030;

server.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
