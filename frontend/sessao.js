const nome = JSON.parse(localStorage.getItem('nome'));
const expira = localStorage.getItem('expira');

if(!nome)
{
    window.location.href = 'login.html';
}
else if (!expira || Date.now() > Number(expira))
{
    alert('Sua sessão expirou. Faça login novamente.')
    logout();
}

setInverval(() => {
    if(Date.now() > Number(localStorage.getItem('expira')))
    {
        alert('Sua sessão expirou. Faça login novamente.')
        logout();   
    }
}, 30000);

function logout(){
    localStorage.removeItem('nome');
    localStorage('expira');
    window.location.href = 'login.html';
}

function voltar()
{
    window.location.href = 'principal.html';
}