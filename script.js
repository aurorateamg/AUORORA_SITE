// Loading Screen

window.addEventListener("load", () => {

setTimeout(() => {

document.getElementById("loader").style.display = "none";

}, 1500);

});

// Scroll Animation

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";

}

});

});

document.querySelectorAll('.box,.product-card,.contact-card').forEach(el => {

el.style.opacity = "0";
el.style.transform = "translateY(50px)";
el.style.transition = "all .8s ease";

observer.observe(el);

});







const loader = document.getElementById("loader");
const welcome = document.getElementById("welcome-screen");

setTimeout(() => {

    loader.style.display = "none";

    welcome.classList.add("show");

    setTimeout(() => {

        welcome.style.opacity = "0";

        setTimeout(()=>{
            welcome.style.display="none";
        },1000);

    },2500);

},3000);