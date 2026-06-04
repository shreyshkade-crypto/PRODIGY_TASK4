```javascript id="p6z3vk"
// Typing Effect

const text =
"Web Developer | CSE Student | Problem Solver";

let index = 0;

function typeEffect() {

    if(index < text.length){

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect,100);
    }
}

window.onload = typeEffect;


// Navbar Background Change On Scroll

window.addEventListener("scroll",function(){

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 4px 20px rgba(0,0,0,0.3)";

    }
    else{

        header.style.boxShadow = "none";
    }

});


// Contact Form Message

const form =
document.querySelector(".contact-form");

form.addEventListener("submit",function(e){

    e.preventDefault();

    alert(
        "Thank you! Your message has been submitted."
    );

    form.reset();

});
```
