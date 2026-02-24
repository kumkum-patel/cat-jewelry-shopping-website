document.addEventListener("DOMContentLoaded", () => {

    const loginBtn = document.querySelector(".login");
    const signupBtn = document.querySelector(".signup");
    const slider = document.querySelector(".slider");
    const formSection = document.querySelector(".form-section");

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    // Toggle forms
    signupBtn.addEventListener("click", () => {
        slider.classList.add("moveslider");
        formSection.classList.add("form-section-move");
    });

    loginBtn.addEventListener("click", () => {
        slider.classList.remove("moveslider");
        formSection.classList.remove("form-section-move");
    });

    // Login submit
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        window.location.href = "../index.html";
    });

    // Signup submit
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        window.location.href = "../index.html";
    });

});
