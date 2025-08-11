const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const consulta = evento.target.elements[0].value;

    const data = new Date();

    const horario = `${data.getFullYear()}/${(data.getMonth() + 1).toString().padStart(2, '0')}/${data.getDate().toString().padStart(2, '0')} ${data.getHours().toString().padStart(2, '0')}h${data.getMinutes().toString().padStart(2, '0')}min`;

    console.log(consulta);
    console.log(horario);

    atualizar(consulta, horario);

    evento.target.elements[0].value = '';
});

function atualizar(consulta, horario) {
    const res = document.getElementById('respostas');
    res.innerHTML += `
        <div class="consulta">
            ${consulta} - realizada às ${horario}
        </div>
    `;
}
