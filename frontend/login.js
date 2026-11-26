const TEMPO_SESSAO = 30 * 60 * 1000

async function entrar() 
{
    const nome = document.getElementById('nome_completo').value;
    const senha = document.getElementById('senha').value;
    const msg = document.getElementById('mensagem').value;
    msg.innerHTML = '';

    if(nome == '' || senha == '')
    {
        msg.innerHTML = 'Preencha login e senha';
        return;
    }

    try{
        const {dados} = await enviarJson('/login', 'POST', {nome, senha});

        if(dados.sucesso)
        {
            localStorage.setItem('nome', JSON.stringify(dados.nome));
            localStorage.setItem('expira', Date.now() + TEMPO_SESSAO);
        }
        else
        {
            msg.innerHTML = dados.mensagem;
            document.getElementById('senha').value;
        }
    }
    catch(erro)
    {
        msg.innerHTML = 'Não foi possível conectar ao servidor';
    }
}