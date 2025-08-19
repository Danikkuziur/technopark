// const { log } = require("console");
document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const loginForm = document.getElementById('loginForm');
    const logoutLink = document.getElementById('logoutLink');
    const ProfileForm = document.getElementById('ProfileForm');

    if(registrationForm) {
        registrationForm.addEventListener('submit', handleRegistration);
    }
    if(loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if(logoutLink) {
        logoutLink.addEventListener('click', handleLogout);
        checkAuthStatus();
    }
    if(window.location.pathname.includes('catalog.html')){
        loadProduct();
    }


    if(ProfileForm){
        ProfileForm.addEventListener('submit', ProfileChange);
    }
});

async function handleRegistration(e){
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        mail: document.getElementById('mail').value,
        password: document.getElementById('password').value,
    };

    const response = await fetch('/register', {
        method: 'POST',
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify(formData),
    });

    const result = await response.json();

    if(result.success) {
        const messageEl = document.getElementById('message');
        messageEl.textContent = 'Регистрация прошла успешно!';

        setTimeout(() => {
            window.location.href = 'authorization.html';
        }, 2000);
    }
}

async function handleLogin(e){
    e.preventDefault();

    const formData = {
        mail: document.getElementById('mail').value,
        password: document.getElementById('password').value,
    };

    const response = await fetch('/login', {
        method: 'POST',
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify(formData),
    });

    if(response.ok){
        window.location.href = 'catalog.html';
    }
    else{
        const error = await response.json();
        const messageEl = document.getElementById('message');
        messageEl.textContent = error.error || 'Ошибка авторизации';
    }
}

async function checkAuthStatus(){
    const response = await fetch('/user');
    const data = await response.json();

    if(data.isAuthenticated){
        const logoutLink = document.getElementById('LogoutLink');
        logoutLink.textContent = data.user.mail;
        logoutLink.href = '/';
    }
}

async function handleLogout(e){
    e.preventDefault();
    const response = await fetch('/logout');

    if(response.ok) {
        window.location.reload();
    }
}

async function loadProduct(){
    const container = document.getElementById('productsContainer');
    const response = await fetch('/api/products');
    const products = await response.json();

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <h3 class = "Name-product">${product.Name}</h3>
            <p class = "Price-product">${product.Price}</p>
        </div>
    `).join('');
}
