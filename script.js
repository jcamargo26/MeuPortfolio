const botao = document.getElementById('meu-botao');
if (botao) {
    botao.addEventListener('click', function() {
        alert('Obrigado por visitar meu portfólio!');
    });
}

const form = document.getElementById('formulario');
const msg = document.getElementById('mensagem-sucesso');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const nome = document.getElementById('campo-nome').value;
        
        msg.textContent = "Olá " + nome + ", sua mensagem foi enviada com sucesso!";
        msg.style.color = "green";
        msg.style.fontWeight = "bold";
        
        form.reset();
    });
}