const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
})

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
})
// STUDENT LOGIN → DASHBOARD
document.getElementById("student-login-form")
    .addEventListener("submit", function (e) {
        e.preventDefault();
        window.location.href = "index.html";
    });

// MENTOR LOGIN → DASHBOARD
document.getElementById("mentor-login-form")
    .addEventListener("submit", function (e) {
        e.preventDefault();
        window.location.href = "index.html";
    });
