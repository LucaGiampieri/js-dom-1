//Primo metodo

const button = document.querySelector(".button");

const photoLamp = document.getElementById("photoLamp");

button.addEventListener('click', () => {
    if (photoLamp.src.includes("yellow_lamp.png")) {
        photoLamp.src = "../img/white_lamp.png";
        button.innerText = 'ACCENDI';
    } else {
        photoLamp.src = "../img/yellow_lamp.png";
        button.innerText = 'SPEGNI';
    }
});

//Secondo metodo 

const buttonOn = document.getElementById('buttonOn');

const buttonOff = document.getElementById('buttonOff');

const photoLampOn = document.getElementById('photoLampOn');

const photoLampOff = document.getElementById('photoLampOff');

const superButton = document.querySelector('.superButton'); 

superButton.addEventListener('click', function () {
        if (buttonOn.classList.contains("displayBlock")) {
            
            buttonOff.classList.add("displayBlock");
            buttonOff.classList.remove("displayNone");

            buttonOn.classList.add("displayNone");
            buttonOn.classList.remove("displayBlock");

            photoLampOn.classList.add("displayNone");
            photoLampOn.classList.remove("displayBlock");

            photoLampOff.classList.add("displayBlock");
            photoLampOff.classList.remove("displayNone");
        } else {
            buttonOff.classList.add("displayNone");
            buttonOff.classList.remove("displayBlock");
              
            buttonOn.classList.add("displayBlock");
            buttonOn.classList.remove("displayNone");
            
            photoLampOn.classList.add("displayBlock");
            photoLampOn.classList.remove("displayNone");

          

            photoLampOff.classList.add("displayNone");
            photoLampOff.classList.remove("displayBlock");

            
        }
    }
)