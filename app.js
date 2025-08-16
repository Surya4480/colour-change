const buttons = document.querySelectorAll(".button");
const body = document.querySelector("body");


buttons.forEach(function(button) {
console.log(button);
button.addEventListener('click', function(e){
    console.log(e);
    console.log(e.target);
    
    if(['grey', 'blue', 'red', 'yellow'].includes(e.target.id)) {
        body.style.backgroundColor = e.target.id;
    }

    

})

})

