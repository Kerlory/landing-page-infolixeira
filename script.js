// Rolagem suave ao clicar no menu
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Função do botão Hero
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Alerta de envio de formulário
document.querySelector('.formulario').addEventListener('submit', e => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
});
