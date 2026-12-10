const mobileMenu=document.getElementbyId('menutop');
const navLinks=document.querySelector('.navlinks');
mobileMenu.addEventListener('click',()=>{
    navLinks.classList.toggle('active');
});