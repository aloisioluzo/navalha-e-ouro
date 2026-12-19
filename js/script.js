/**
 * Criação do menu mobile
 */

const btnMenu = document.querySelector("#btn-menu");
const menu = document.querySelector("#menu");


btnMenu.addEventListener("click", () => {
    const ativo = menu.classList.toggle('ativo');
    btnMenu.setAttribute('aria-expanded', ativo);
});

menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        menu.classList.remove('ativo');
        btnMenu.setAttribute('aria-expanded', 'false')
    })
})