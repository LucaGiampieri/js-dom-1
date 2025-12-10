const buttonOn = document.querySelector(".button");

const photoLampOff = document.getElementById("photoLamp");

buttonOn.addEventListener('click', () => {
    if (photoLampOff.src.includes("yellow_lamp.png")) {
        photoLampOff.src = "../img/white_lamp.png";
        buttonOn.innerText = 'ACCENDI';
    } else {
        photoLampOff.src = "../img/yellow_lamp.png";
        buttonOn.innerText = 'SPEGNI';
    }
});