const botaoEnviar = document.querySelector('body > section button');
const campoEmail = document.querySelector('body > section input');

botaoEnviar.addEventListener('click', function (evento) {
    evento.preventDefault();
    alert('E-mail enviado com sucesso!');
    campoEmail.value = '';
});

/* o campo de cima vai dizer ome miel foi emncisido com sucesso*/