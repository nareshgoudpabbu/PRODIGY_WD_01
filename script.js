
window.addEventListener('scroll',()=>{
const nav=document.getElementById('navbar');
window.scrollY>50 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
});

document.getElementById('menu-toggle').addEventListener('click',()=>{
document.getElementById('nav-links').classList.toggle('active');
});
