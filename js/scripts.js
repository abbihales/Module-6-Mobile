const theTime = new Date();
document.querySelector('#year').textContent = theTime.getFullYear();

const btnElement = document.querySelector('#primaryNav > button');
const navElement = document.querySelector('#primaryNav > ul');

btnElement.addEventListener('click', () => {
    navElement.classList.toggle('open');
    btnElement.classList.toggle('open');
});