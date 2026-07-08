const serhInput = document.querySelector('#serh-input');
const btnGonder = document.querySelector('#btn-gonder');
const serhlerDiv = document.querySelector('#serhler');

btnGonder.addEventListener('click', function() {
    const metn = serhInput.value.trim();

    
    if (metn === "") {
        alert("Zəhmət olmasa şərh yazın!");
        return;
    }

    const yeniSerhContainer = document.createElement('div');
    yeniSerhContainer.classList.add('serh-kutusu');

    const p = document.createElement('p');
    p.textContent = metn;

    const silBtn = document.createElement('button');
    silBtn.textContent = 'Sil';

   
    silBtn.addEventListener('click', function() {
        yeniSerhContainer.remove();
    });

   
    yeniSerhContainer.appendChild(p);
    yeniSerhContainer.appendChild(silBtn);
    serhlerDiv.appendChild(yeniSerhContainer);

   
    serhInput.value = "";
});