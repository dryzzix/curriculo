// Exemplo de interatividade simples
document.getElementById('downloadBtn').addEventListener('click', function() {
    alert('Obrigado pelo interesse! Você pode imprimir esta página como PDF para salvar meu currículo.');
    
    // Logica simples para mudar a cor do botão ao clicar
    this.style.backgroundColor = '#22c55e';
    this.innerText = 'Log enviado ao console!';
    
    console.log("O recrutador interagiu com o currículo em: " + new Date().toLocaleString());
});