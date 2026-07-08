const btnKartYarat = document.querySelector('#btn-kart-yarat');
const qalereya = document.querySelector('#qalereya');

const rengler = ["tomato", "gold", "mediumseagreen", "cornflowerblue", "orchid"];
let saygac = 0;

btnKartYarat.addEventListener('click', function() {
    saygac++; 

    const yeniKart = document.createElement('div');
    yeniKart.classList.add('kart');
    yeniKart.textContent = saygac;

    
    const tesadufiIndeks = Math.floor(Math.random() * rengler.length);
    yeniKart.style.backgroundColor = rengler[tesadufiIndeks];


    yeniKart.addEventListener('click', function() {
        yeniKart.remove();
    });

  
    qalereya.appendChild(yeniKart);
});