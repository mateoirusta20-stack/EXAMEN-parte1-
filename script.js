let imagenes = [
    "img1.jpg",
    "img2.jpg",
    "img3.jpg",
    "img4.jpg",
    "img5.jpg"
];

let posicion = 0;

setInterval(() => {

    posicion++;

    if(posicion >= imagenes.length){
        posicion = 0;
    }

    document.getElementById("imagen").src =
    imagenes[posicion];

}, 2000);