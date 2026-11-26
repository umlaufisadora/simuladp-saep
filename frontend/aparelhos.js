carregarClientes();
async function carregarClientes(){
    const clientes = await buscarJson('/clientes');
    const select = document.getElementById('cliente_id');
        clientes.forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.nome}</option>`;
    });
}
