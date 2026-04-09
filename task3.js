// Image Carousel

let images = [
"https://picsum.photos/id/1015/600/350",
"https://picsum.photos/id/1016/600/350",
"https://picsum.photos/id/1018/600/350",
"https://picsum.photos/id/1020/600/350"
];

let index = 0;

function showImage(){
document.getElementById("carouselImage").src = images[index];
}

function nextImage(){
index++;
if(index >= images.length){
index = 0;
}
showImage();
}

function prevImage(){
index--;
if(index < 0){
index = images.length - 1;
}
showImage();
}


// Fetch API (Joke)

function getJoke(){

fetch("https://official-joke-api.appspot.com/random_joke")

.then(response => response.json())

.then(data => {

document.getElementById("joke").innerText =
data.setup + " - " + data.punchline;

})

.catch(error => {

document.getElementById("joke").innerText =
"Error loading joke.";

});

}