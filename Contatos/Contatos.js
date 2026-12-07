function enviar(){
  var nome = document.getElementById("nome").value;
  var email = document.getElementById("email").value;
  var assunto = document.getElementById("assunto").value;
  var mensagem = document.getElementById("mensagem").value;
  if (nome == "" || email == "" || assunto == "" || mensagem == "") {
    alert("Preencha todos os campos!");
}
  else{
    alert("Mensagem enviada com sucesso!");
  }
}