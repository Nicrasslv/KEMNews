const formulario = document.querySelector('.receberEMail form');
const campoEmail = document.querySelector('#email');

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault(); 
    alert('E-mail cadastrado com sucesso!');
    campoEmail.value = ''; 
});