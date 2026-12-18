
const output = document.getElementById("output");
const loading = document.getElementById("loading");
const error = document.getElementById("error");



const images = [
    { url: "https://picsum.photos/id/237/200/300" },
    { url: "https://picsum.photos/id/238/200/300" },
    { url: "https://picsum.photos/id/239/200/300" }
];


// Step 1: Create downloadImage function

function downloadImage(url) {

    return new Promise(function(resolve, reject) {

        let img = new Image();

        img.src = url;

        img.onload = function() {
            resolve(img);
        };

        img.onerror = function() {
            reject("Failed to download image: " + url);
        };

    });

}


// Step 2: Download all images using Promise.all()

Promise.all(
    images.map(function(image) {
        return downloadImage(image.url);
    })
)


// Step 3: Handle successful downloads

.then(function(results) {

    loading.style.display = "none";

    output.innerHTML = "";

    for (let i = 0; i < results.length; i++) {

        output.appendChild(results[i]);

    }

})


// Step 4: Handle errors

.catch(function(err) {

    loading.style.display = "none";

    error.innerText = err;

});
