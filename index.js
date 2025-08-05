for(i=0;i<document.querySelectorAll("button").length;i++){

document.querySelectorAll("button")[i].addEventListener("click", handleclick);// handleclick is without parenthesis as it will directly trigger without clicking
function handleclick(){
      alert(" I was samshed");

  
    
this.style.color= "white"; // this refers to the button that was clicked 
var buttonInnerHTML = this.innerHTML; // this refers to the button that was clicked
makesound(buttonInnerHTML); // this will call the makesound function with the buttonInnerHTML as argument

buttonanimation(buttonInnerHTML); // this will call the buttonanimation function with the buttonInnerHTML as argument






}};
document.addEventListener("keypress", function(event) {
    alert("key pressed: " + event.key);
makesound(event.key); // event.key gives the key that was pressed
buttonanimation(event.key); // this will call the buttonanimation function with the event.key as argument

});//.key gives the key that was pressed



// by anonymous function 
//document.querySelector("button").addEventListener("click", function() {alert(" I was samshed");});
 function makesound(key){
    switch(key){
    case "w":
        var audio = new Audio("./sounds/tom-1.mp3");
        audio.play();
        break;
    case "a":
        var audio = new Audio("./sounds/tom-2.mp3");
        audio.play();
        break;
    case "s":
        var audio = new Audio("./sounds/tom-3.mp3");
        audio.play();
        break;
    case "d":
        var audio = new Audio("./sounds/tom-4.mp3");
        audio.play();
        break;
    case "j":
        var audio = new Audio("./sounds/snare.mp3");
        audio.play();
        break;
    case "k":
        var audio = new Audio("./sounds/kick-bass.mp3");
        audio.play();
        break;
    case "l":
        var audio = new Audio("./sounds/crash.mp3");
        audio.play();
        break;
    default:
        console.log(key);
    }


 }
  function buttonanimation(currentkey){
    var activeButton = document.querySelector("." + currentkey);
    activeButton.classList.add("pressed");
    setTimeout(function() {
        activeButton.classList.remove("pressed");
    }, 100); // removes the class after 100 milliseconds
  }