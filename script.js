// Função para botão no banner
function showAlert() {
    alert("Bem-vindo ao Agrinho! Vamos fortalecer o agro juntos!");
}

// Envio de formulário
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    alert(`Obrigado, ${nome}! Sua mensagem foi enviada.`);
    this.reset();
});
