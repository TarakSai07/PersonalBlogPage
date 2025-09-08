//dark mode toggle
const dartModeToggle = document.getElementById("darkModeToggle");
dartModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    //updating buttons
    if(document.body.classList.contains("dark-mode")){
        dartModeToggle.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    }
    else{
        dartModeToggle.textContent =  "🌙 Dark Mode";
        localStorage.setItem("theme","light")
    }
});
//loading saved data
window.addEventListener("DOMContentLoaded",() => {
    if(localStorage.getItem("theme")==dark){
        document.body.classList.add("dark-mode");
        dartModeToggle.textContent = "☀️ Light Mode";
    }
});






//scrolling from bottom to top
//when we scroll it, it will check it suitable to go top or not
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll",() => {
    
    if(window.scrollY > 200)
    {
        scrollTopBtn.style.display = "block";
    }
    else
    {
        scrollTopBtn.style.display = "none";
    }
});
 
 //when we click it it will go to top
 scrollTopBtn.addEventListener("click",() => {
    window.scrollTo({top : 0, behavior : "smooth"});
 });