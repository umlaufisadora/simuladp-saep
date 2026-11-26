listar();

async function listar() 
{
    montarTabela(await buscarJson('/alunos'));    
}

function montarTabela(lista){
    document.getElementById('tabela').innerHTML = lista.map(item => `
        <tr>
            <td>${item.id}</td>
            <td>${item.nome}</td>
            <td>${item.email}</td>
            <td>
            <button onclick="editar(${item.id})">Editar</button>
            <button onclick="excluir(${item.id})">Excluir</button>
        </tr>`
    )

    function lerCampos()
    {
        return{
            nome: document.getElementById('nome').value,
            cpf: document.getElementById('cpf').value,
            email: document.getElementById('email').value,
            senha: document.getElementById('senha').value,
            matricula: document.getElementById('matricula').value
        }
    }

    const MENSAGENS = {
        nome: 'Informe o nome',
        cpf: 'Informe o cpf',
        matricula: 'Informe a matricula',
        email: 'Informe o e-mail',
        senha: 'Informe o senha'
    }

    function camposValidados(dados)
    {
        for(const campo in MENSAGENS)
        {
            if(dados[campo] == '')
            {
                alert(MENSAGENS[campo]);
                return false;
            }
        }
        return true;
    }
}

async function cadastrar() 
{
    const dados = lerCampos();
    if(!camposValidados(dados)) return;
    
    if(await enviar('/alunos', 'POST', dados))
    {
        limparCampos();
        listar();
    }

    function limparCampos()
    {
        ['nome', 'cpf', 'matricula', 'email', 'senha'].forEach(id => document.getElementById(id).value = '');
    }
}

async function pesquisar() 
{
    const termo = document.getElementById('busca').value;

    if(termo == '')
    {
        listar();
        return;
    }

    const lista = await buscarJson(`/alunos/busca/${termo}`);
    if(lista.length == 0) alert('Nenhum registro encontrado.');
    montarTabela(lista);
}

async function editar(id) 
{
    const atual = await buscarJson(`/alunos/${id}`);
    
    const nome = prompt('Nome ', atual.nome);

    const email = prompt('E-mail ', atual.email);
    
    if(email == null) return;

    await enviar(`/alunos/${id}`, 'PUT', {nome, email});

    listar();
}

async function excluir(id) {
    if(!confirm('Deseja excluir este registro?')) return;

    await enviar(`/alunos/${id}`, 'DELETE');
    listar();
    
}