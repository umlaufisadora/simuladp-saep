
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

    const sql = 'SELECT id, nome_completo, login FROM alunos WHERE login = ? AND senha = SHA2(?,256)';

    connection.query(sql, [nome_completo, senha], (erro, resultados) => {
        if(erro) return res.status(500).json({sucesso : false, mensagem: erro.message});

        if (resultados.length == 0)
        {
            return res.json({sucesso: false, mensagem: 'Login ou senha inválidos.'});
        }

        res.json[({ sucesso: true, usuario: resultados[0]})];
    })
})

server.get('alunos', (req, res) => {
    const sql = 'SELECT id, nome_completo, cpf, matricula, email FROM alunos ORDER BY nome_completo';
    
    connection.query(sql, (erro, resultados) => {
        if(erro) return res.status(500).json({mensagem: erro.message});
        res.json(resultados);
    })
})

server.post('/alunos', (req, res) => {
    const {cpf, nome_completo, matricula, email, senha} = req.body;

    const sql = 'INSERT INTO alunos (cpf, nome_completo, matricula, email, senha VALUES (?, AES_ENCRYPT(?,?), ?, ?, AES_ENCRYPT(?,?))';

    connection.query(sql, [cpf, nome_completo, matricula, email, senha], (erro, resultado) => {
        if(erro)
        {
            if(erro.code == 'ER_DUP_ENTRY')
            {
                return res.status(400).json({json({mensagem:'CPF ou e-mail já cadastrado'})})
            }
            return res.status(500).json({mensagem: erro.mensagem});
        }
        res.json({mensagem: 'Aluno cadastrado com sucesso!', id: resultado.insertId});
    });
});

server.put('/alunos/:id', (req, res) => {
    const {cpf, nome_completo, matricula, email, senha} = req.body;

    const sql = `
    UPDATE alunos SET nome_completo = ?, cpf = AES_ENCRYPT(?,?), matricula = ?, email = ?, senha = AES_ENCRYPT(?,?)
    WHERE id = ?`;

    connection.query(sql, [cpf, nome_completo, matricula, email, senha, req.params.id], (erro) =>{
        if(erro) return res.status(500).json({mensagem: erro.message});
        res.json({mensagem: 'Aluno atualizado com sucesso'});
    })
})

ROTA
server.delete('/clientes/:id', (req, res) => {
 connection.query('DELETE FROM clientes WHERE id = ?', [req.params.id], (erro) => 
    {
    if (erro) {
        if (erro.code == 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ mensagem: 'Cliente possui aparelhos e não pode ser excluído.' });
        }
            return res.status(500).json({ mensagem: erro.message });
        }
        res.json({ mensagem: 'Cliente removido com sucesso.' });
    });
});

server.post('/aparelhos', (req, res) => {
    const { cliente_id, modelo, data_entrada, tipo } = req.body;
    if (!cliente_id) {
        return res.status(400).json({ mensagem: 'O aparelho deve ser associado a um cliente.'});
    }
    const sql = 'INSERT INTO aparelhos (cliente_id, modelo, data_entrada, tipo) VALUES (?, ?, ?, ?)';
    
    connection.query(sql, [cliente_id, modelo, data_entrada, tipo], (erro, resultado) => 
        {
        if (erro) return res.status(500).json({ mensagem: erro.message });
        res.json({ mensagem: 'Aparelho cadastrado com sucesso!', id: resultado.insertId });
    });
});

server.get('/atendimentos', (req, res) => {
 const sql = `
    SELECT a.id, a.tecnico, a.data_atendimento, a.horario,
    ap.modelo, ap.tipo, ap.data_entrada,
    c.nome AS cliente_nome, CAST(AES_DECRYPT(c.cpf, ?) AS CHAR) AS cliente_cpf,
    c.email AS cliente_email, c.telefone AS cliente_telefone
    FROM atendimentos a
    INNER JOIN aparelhos ap ON ap.id = a.aparelho_id
    INNER JOIN clientes c ON c.id = ap.cliente_id
    ORDER BY a.data_atendimento, a.horario
    `;
    connection.query(sql, [CHAVE], (erro, resultados) => {
        if (erro) return res.status(500).json({ mensagem: erro.message });
    res.json(resultados);
    });
});

server.get('/atendimentos/:id', (req, res) => {
 connection.query('SELECT * FROM atendimentos WHERE id = ?', [req.params.id], (erro,
resultados) => {
 if (erro) return res.status(500).json({ mensagem: erro.message });
 res.json(resultados[0]);
 });
});
server.put('/atendimentos/:id', (req, res) => {
 const { data_atendimento, horario } = req.body;
 const sql = 'UPDATE atendimentos SET data_atendimento = ?, horario = ? WHERE id = ?';
 connection.query(sql, [data_atendimento, horario, req.params.id], (erro) => {
 if (erro) return res.status(500).json({ mensagem: erro.message });
 res.json({ mensagem: 'Data atualizada com sucesso.' });
 });
});

const PORT = 3030;

server.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
