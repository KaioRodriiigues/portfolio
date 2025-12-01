// Selecionando o botão e os cards extras
const btnVerMais = document.getElementById('ver-mais-btn');
const cardsExtras = document.querySelectorAll('.card.extra');

// Adicionando evento de clique no botão
btnVerMais.addEventListener('click', () => {
    // Alterna a visibilidade dos cards extras
    cardsExtras.forEach(card => {
        card.style.display = card.style.display === 'none' || card.style.display === '' ? 'block' : 'none';
        card.style.opacity = card.style.display === 'block' ? '1' : '0'; // Aplica a animação suave
    });

    // Altera o texto do botão dependendo do estado
    if (btnVerMais.textContent === 'Ver mais projetos') {
        btnVerMais.textContent = 'Ver menos projetos';
    } else {
        btnVerMais.textContent = 'Ver mais projetos';
    }
});
