const sifreInput = document.querySelector('#sifre-input');
const mesaj = document.querySelector('#mesaj');

sifreInput.addEventListener('input', function(event) {
    const dəyər = event.target.value;
    const uzunluq = dəyər.length;

    if (uzunluq === 0) {
        mesaj.textContent = '';
        return;
    }

    
    if (uzunluq < 6) {
        mesaj.textContent = `Zəif şifrə (${uzunluq} simvol)`;
        mesaj.style.color = 'red';
    } else if (uzunluq >= 6 && uzunluq <= 9) {
        mesaj.textContent = `Orta şifrə (${uzunluq} simvol)`;
        mesaj.style.color = 'orange';
    } else {
        mesaj.textContent = `Güclü şifrə (${uzunluq} simvol)`;
        mesaj.style.color = 'green';
    }
});