const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
const currentPage=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav a').forEach(link=>{if(link.getAttribute('href')===currentPage)link.classList.add('active');});
const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
