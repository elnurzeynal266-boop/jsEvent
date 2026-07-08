const lampa = document.querySelector('#lampa');
const btnLampa = document.querySelector('#btn-lampa');

// Vəziyyəti yoxlamaq üçün dəyişən
let yanir = false;

btnLampa.addEventListener('click', function() {
    if (!yanir) {
        lampa.style.backgroundColor = 'yellow';
        btnLampa.textContent = 'Söndür';
        yanir = true;
    } else {
        lampa.style.backgroundColor = 'grey';
        btnLampa.textContent = 'Yandır';
        yanir = false;
    }
});