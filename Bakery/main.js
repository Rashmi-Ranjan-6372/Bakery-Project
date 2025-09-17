let Home = document.getElementById("home");
let About = document.getElementById("about");
let Menu = document.getElementById("menu");
let Resturant = document.getElementById("resturant");
let Order = document.getElementById("order");
let Contact = document.getElementById("contact");

let About_Page = document.getElementById("about_page");
let MainPage = document.getElementById("main");
let Welcome = document.getElementById("welcome");
let featuredFood = document.getElementById("featured_food");
let App = document.getElementById("app");
let bestFood = document.getElementById("best_food");
let newsLetter = document.getElementById("news_letter");
let footer = document.getElementById("footer_part");

Home.addEventListener("click",function(e){
    About_Page.style.display="block";
    MainPage.style.display="block";
    Welcome.style.display="block";
    featuredFood.style.display="block";
    App.style.display="block";
    bestFood.style.display="block";
    newsLetter.style.display="block";
    footer.style.display="block";
});

About.addEventListener("click",function(e){
    About_Page.style.display="block";
    MainPage.style.display="none";
    Welcome.style.display="none";
    featuredFood.style.display="none";
    App.style.display="block";
    bestFood.style.display="none";
    newsLetter.style.display="block";
    footer.style.display="block";
});

