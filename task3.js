const olchu = document.getElementById("olchu");
        const qiymet = document.getElementById("qiymet");

        olchu.addEventListener("change", function(event) {
            const mebleg = event.target.value;

            if (mebleg === "") {
                qiymet.textContent = "";
            } else {
                qiymet.textContent = `Ödəniləcək məbləğ: ${mebleg} AZN`;
            }
        });

        function odenildi() {
            alert ("Ödənildi")
        }