// Loading Screen

setTimeout(() => {

    document.getElementById("loading").style.display = "none";

}, 2500);


// Bintang

for(let i = 0; i < 120; i++){

    const star = document.createElement("div");

    star.innerHTML = "✦";

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.fontSize = Math.random() * 10 + 8 + "px";

    document.body.appendChild(star);
}


// Buka Amplop

function openLetter(){

    const music = document.getElementById("bgMusic");

    music.play();

    document.getElementById("typing").innerHTML = "";

    i = 0;

    document.getElementById("welcome").style.display = "none";

    document.getElementById("letterPage").style.display = "flex";

    typeText();
}


// Typing Effect

const text = `

Hai Samyang acuuu.

Sumpa ya, jumjur aku kangen, apalagi sekarang udah jarang banget interaksi.

But, makasi ya.. karena selalu ada,
selalu bertahan,
dan eum.. selalu sabar sama aku.

Jaga kesehatan ya sayangg, cepat sembuh, jangan sakit yaa.

Aku sayang kamu, always.
`;

let i = 0;

function typeText(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typeText, 50);
    }
}


// Slider Foto

const photos = [

    "img/1.png",
    "img/2.png",
    "img/3.png",
    "img/4.png"

];

let current = 0;

setInterval(() => {

    current++;

    if(current >= photos.length){

        current = 0;
    }

    document.getElementById("slide").src =
    photos[current];

}, 2500);



// Ending

function showEnding(){

    document.getElementById("letterPage").style.display = "none";

    document.getElementById("ending").style.display = "flex";
}