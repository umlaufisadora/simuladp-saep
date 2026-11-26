// "2026-11-10" → "10/11/2026"
function formatarData(data){
 const [ano, mes, dia] = data.split('-');
 return `${dia}/${mes}/${ano}`;
}
// "14:00:00" → "14:00"
function formatarHora(hora){
 return hora.substring(0, 5);
}
// "111.222.333-44" → "***.222.333-**" (LGPD)
function mascararCpf(cpf){
 return cpf ? '***' + cpf.substring(3, 11) + '-**' : '';
}

async function editarData(id){
 const atual = await buscarJson(`/atendimentos/${id}`);
 const data_atendimento = prompt('Nova data (AAAA-MM-DD)', atual.data_atendimento);
 if(data_atendimento == null) return;
 const horario = prompt('Horário (HH:MM)', atual.horario.substring(0, 5));
 if(horario == null) return;
 await enviar(`/atendimentos/${id}`, 'PUT', { data_atendimento, horario });
 listar(); // a lista volta ordenada pelo servidor
}