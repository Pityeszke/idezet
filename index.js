//idézet megjelenetése
const randomIndex = Math.floor(Math.random() * idezetek.length);
function idezetmegjelenitese(randomIndex){
    const idezetDiv = document.getElementById("idezet");
    
    const randomIdezet = idezetek[randomIndex];
    idezetDiv.innerHTML = `<p>"${randomIdezet.idezet}"</p><p id="szerzo">- ${randomIdezet.szerzo}</p>`;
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
idezetmegjelenitese(randomIndex);