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
function Hozzaad(){
    const idezet = document.getElementById("idezet").textContent;
    const Kedvenc_lista =document.getElementById("kedvenc_idezetek");
    const li = document.createElement("li");
    li.textContent = idezet;
    Kedvenc_lista.appendChild(li);
}
idezetmegjelenitese(randomIndex);