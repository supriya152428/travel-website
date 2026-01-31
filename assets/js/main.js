
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

/* Show Menu */
if(navToggle){
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

/* Hide Menu */
if(navClose){
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

/* Close menu when clicking link */
document.querySelectorAll('.nav__link').forEach(link =>{
  link.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
});


/*=============== HOME SLIDER ===============*/
const slides = document.querySelectorAll('.home__slide');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
let currentSlide = 0;

function showSlide(index){
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

prevBtn.addEventListener('click', () => {
  currentSlide--;
  if(currentSlide < 0) currentSlide = slides.length -1;
  showSlide(currentSlide);
});

nextBtn.addEventListener('click', () => {
  currentSlide++;
  if(currentSlide >= slides.length) currentSlide = 0;
  showSlide(currentSlide);
});

/* Optional: Auto-slide every 5 seconds */
setInterval(() => {
  currentSlide++;
  if(currentSlide >= slides.length) currentSlide = 0;
  showSlide(currentSlide);
}, 5000);