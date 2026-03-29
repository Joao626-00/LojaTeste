const bar = document.getElementById('bar'); // Seleciona o elemento de menu
const close = document.getElementById('close'); // Seleciona o elemento de fechar
const nav = document.getElementById('navbar');// Seleciona os elementos do DOM

if (bar) { // Adiciona verificação para o elemento 'bar'
    bar.addEventListener('click', () => { // Adiciona evento de clique
      nav.classList.add('active');  // Adiciona a classe 'active' ao clicar
    });

}
if (close) { // Adiciona verificação para o elemento 'close'
    close.addEventListener('click', () => {     // Adiciona evento de clique
        nav.classList.remove('active');        // Remove a classe 'active' ao clicar
    });     
}