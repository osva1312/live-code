let navbarColor = document.querySelector('#navbarColor');
let linkColor = document.querySelectorAll('.linkColor');
let logo_navbar = document.querySelector('.image1')

window.addEventListener('scroll', () => {
    if(window.scrollY > 0){
        navbarColor.style.backgroundColor = 'var(--dark-custom)';
        linkColor.forEach((navlink) => {
            navlink.style.color = 'var(--white-custom)'
        })
        logo_navbar.src = "http://127.0.0.1:5500/media/logonegro.png";
    }else{
        navbarColor.style.backgroundColor = 'transparent';
        linkColor.forEach((navlink) => {
            navlink.style.color ='var(--dark-custom)'
        })
        logo_navbar.src ="http://127.0.0.1:5500/media/logoblanco.jpeg";
    }
})
      //interval
let numberOne = document.querySelector('#numberOne');
let numberTwo = document.querySelector('#numberTwo');
let numberThree = document.querySelector('#numberThree');

 function createInterval(finalN, element){
    let counter = 0;
    let interval = setInterval(() => {
        if(counter < finalN){
            counter++;
            element.innerHTML = counter
        } else{
            clearInterval(interval)
        }
    })
 }
 let confirm = false;
 let observer = new IntersectionObserver((entries) =>{
    entries.forEach((entry) => {
        if(entry.isIntersecting && confirm == false){
            createInterval(250, numberOne);
            createInterval(180, numberTwo);
            createInterval(300, numberThree);
            confirm = true
            setTimeout(() => {
                confirm= false
                
            }, 5000);
        }
    })
 })
 
 observer.observe(numberOne);

 //reviews
 let reviews = [
    {name: 'Mercedes', review: 'Todo muy bueno'},
    {name: 'Antonella', review: 'Consiglio molto questo sito'},
    {name: 'Fabio', review: 'Ottimo'},

 ]
 let carouselInner = document.querySelector('.carousel-inner');
 
 reviews.forEach((review, index) => {
    let div = document.createElement('div');
    div.classList.add('carousel-item');
    if(index === 0){
        div.classList.add('active')
    }
    div.innerHTML=`
    <div class = "reviewCard">
        <p class = "lead fw-bold">${review.name}</p>
        <p class = "p-3">${review.review}</p>
        </div>
        `;
        carouselInner.appendChild(div)
 });