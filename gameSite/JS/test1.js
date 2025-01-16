// Source: https://jellepelgrims.com/posts/devlog/3-parallax-scrolling


const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var layers = [
    { src: 'img/cloud_lonely.png', speed: 1 }, //smaller speed number slower it's in the background
    { src: 'img/glacial_mountains.png', speed: 2 }, // middle layer goes at a slightly faster speed 
    { src: 'img/Ice_Platform.png', speed: 4 } // foreground and it moves the fastest
]

var images = []; //array that holds the images for each layer after loop
var offset = []; // array that holds the offset values for the images in the image loop that will be changed during animation

layers.forEach((layer, index) => {
    var img = new Image();
    img.src = layer.src; //
    images.push(img);   // adding the images to the vector 
    offset[index] = 0; // assining the offset values 
});

images[2].id = 'platform';
console.log(images[2].id);

let scrollSpeed = 10; // Pixels per frame
let xOffset = 0;

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    layers.forEach((layer, index) => {
        var img = images[index];
        var speed = layer.speed;

        if(index == 0 || index == 1){
        //Draw the first instance of the image
        ctx.drawImage(img, offset[index], 0, canvas.width, canvas.height);

        // Draw the second instance for seamless looping
        ctx.drawImage(img, offset[index] + canvas.width, 0, canvas.width, canvas.height);
        }
        else if (index==2){
            //Draw the first instance of the image
        ctx.drawImage(img, offset[index], 0, 50, 10);

        // Draw the second instance for seamless looping
        ctx.drawImage(img, offset[index] + canvas.width, 0, 50, 10);
        }
        offset[index] -= speed;

        // Update the offset = move the images 
        if (offset[index] <= -canvas.width) {
            offset[index] = 0;
        }
    });


    requestAnimationFrame(draw); // Loop the draw function
}


//preloads everything
let imagesLoaded = 0;
images.forEach(img => {
    img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === images.length) {
            draw();
        }
    };
});