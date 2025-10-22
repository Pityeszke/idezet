//idézet megjelenetése
const randomIndex = Math.floor(Math.random() * idezetek.length);
function idezetmegjelenitese(randomIndex){
    const idezetDiv = document.getElementById("idezet_doboz");
    
    const  randomIdezet = idezetek[randomIndex];
    idezetDiv.innerHTML = `<p id="idezet">"${randomIdezet.idezet}"</p><p id="szerzo">- ${randomIdezet.szerzo}</p>`;
    // nyilakkal lépegetni az idézetek között
    document.onkeydown = function(event) {
        switch (event.keyCode) {
            case 37: // balra nyíl
                idezetmegjelenitese(randomIndex-1);
            break;
            case 39: // jobbra nyíl
                idezetmegjelenitese(randomIndex+1);
            break;
    }
    
}}
let kedvencIndex = 0; // Track the currently visible favorite

function Hozzaad(){
    const idezet = document.getElementById("idezet").textContent+"-"+document.getElementById("szerzo").textContent;
    const Kedvenc_lista = document.getElementById("kedvenc_idezetek");
    const p = document.createElement("p");
    p.textContent = idezet;
    Kedvenc_lista.appendChild(p);

    // Always show the first one after adding
    kedvencIndex = 0;
    updateKedvencVisibility();
}

function updateKedvencVisibility() {
    const Kedvenc_lista = document.getElementById("kedvenc_idezetek");
    const pTags = Kedvenc_lista.getElementsByTagName("p");
    for (let i = 0; i < pTags.length; i++) {
        pTags[i].style.display = (i === kedvencIndex) ? "block" : "none";
    }
}

function ballra(){
    const Kedvenc_lista = document.getElementById("kedvenc_idezetek");
    const pTags = Kedvenc_lista.getElementsByTagName("p");
    if (pTags.length === 0) return;
    kedvencIndex = (kedvencIndex - 1 + pTags.length) % pTags.length;
    updateKedvencVisibility();
}

function jobbra(){
    const Kedvenc_lista = document.getElementById("kedvenc_idezetek");
    const pTags = Kedvenc_lista.getElementsByTagName("p");
    if (pTags.length === 0) return;
    kedvencIndex = (kedvencIndex + 1) % pTags.length;
    updateKedvencVisibility();
}
idezetmegjelenitese(randomIndex);