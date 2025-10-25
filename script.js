const myImage = document.getElementById("myImage");
const myButton = document.getElementById("myButton");


myButton.addEventListener("click", event => {
    if(myImage.style.visibility === "hidden"){
        myImage.style.visibility = "visible";
        myButton.textContent = "Baaaaaa";
    }
    else{
        myImage.style.visibility = "hidden";
        myButton.textContent = "Cilukkkk";
    }
});