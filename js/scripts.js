

//seleção de elementos
//Abre e fecha Menu na versão mobile
const menuBtn = document.querySelector('#menu');
const closeMenuBtn = document.querySelector('#close-menu');
const menu = document.querySelector('#mobile-navbar');

//Aciona o item do menu de ancoragem
const desktopLinks = document.querySelectorAll("#navbar a");
const mobileLinks = document.querySelectorAll("#mobile-navbar a");
const allLinks = [...desktopLinks,...mobileLinks];

// Banners
const slides = document.querySelectorAll(".banner");
const dots = document.querySelectorAll(".dot");
let slideIndex = 0;


//Função
function Inverte(e){
  menu.classList.toggle('menu-active');
}

function smoothScroll(e){
  e.preventDefault();
  const href = this.getAttribute("href");
  const offsetTop = document.querySelector(href).offsetTop;

  scroll({
    top:offsetTop,
    behavior:"smooth",
  });

  setTimeout(() => {
    if (menu.classList.contains("menu-active")) {
      menu.classList.remove("menu-active");
    }
  }, 500);

}

function ShowSlides(){
  console.log("oi");

  for (let i = 0; i< slides.length; i++){
    console.log(slides.length);
    slides[i].classList.remove("active");
    dots[i].classList.remove("active")
  }

  slideIndex++;
  console.log(slideIndex);

  if(slideIndex >slides.length){
    slideIndex=1;
  }
  slides[slideIndex-1].classList.add("active");
  dots[slideIndex-1].classList.add("active");
  setTimeout(ShowSlides,3000)
}

//Eventos

[menuBtn, closeMenuBtn].forEach((btn) => {
    btn.addEventListener('click', Inverte);
});


//Aciona o item do menu de ancoragem
allLinks.forEach((link)=> {
  link.addEventListener("click",smoothScroll);
});

//Inicialização
ShowSlides();