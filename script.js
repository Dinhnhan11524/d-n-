// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu-item');
    const pages = document.querySelectorAll('.page');

    // Handle menu item clicks
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all menu items
            menuItems.forEach(menuItem => menuItem.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Hide all pages
            pages.forEach(page => page.classList.add('hidden'));
            
            // Show selected page
            const pageId = this.getAttribute('data-page');
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.remove('hidden');
            }
        });
    });

    // BMI Form functionality
    const bmiForm = document.querySelector('.bmi-form');
    if (bmiForm) {
        bmiForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const height = parseFloat(document.getElementById('height').value) / 100; // Convert cm to m
            const weight = parseFloat(document.getElementById('weight').value);
            const resultDiv = document.getElementById('bmi-result');
            
            if (height > 0 && weight > 0) {
                const bmi = weight / (height * height);
                let category = '';
                let color = '';
                
                if (bmi < 18.5) {
                    category = 'Gầy';
                    color = '#ff9800';
                } else if (bmi < 25) {
                    category = 'Bình thường';
                    color = '#4caf50';
                } else if (bmi < 30) {
                    category = 'Thừa cân';
                    color = '#ff9800';
                } else {
                    category = 'Béo phì';
                    color = '#f44336';
                }
                
                resultDiv.innerHTML = `BMI của bạn: ${bmi.toFixed(2)} - ${category}`;
                resultDiv.style.backgroundColor = color;
                resultDiv.style.color = 'white';
                resultDiv.classList.add('show');
            } else {
                resultDiv.innerHTML = 'Vui lòng nhập chiều cao và cân nặng hợp lệ!';
                resultDiv.style.backgroundColor = '#f44336';
                resultDiv.style.color = 'white';
                resultDiv.classList.add('show');
            }
        });
    }

    // Color Change functionality
    const colorButtons = document.querySelectorAll('.color-btn');
    const colorDisplay = document.getElementById('color-display');
    
    colorButtons.forEach(button => {
        button.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            colorDisplay.style.backgroundColor = color;
            colorDisplay.style.borderColor = color;
            
            // Update text color based on brightness
            const rgb = hexToRgb(color);
            const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
            colorDisplay.style.color = brightness > 128 ? '#333' : '#fff';
        });
    });

    // Counter functionality
    const increaseBtn = document.getElementById('increase');
    const decreaseBtn = document.getElementById('decrease');
    const resetBtn = document.getElementById('reset');
    const countValue = document.getElementById('count-value');
    
    let count = 0;
    
    if (increaseBtn) {
        increaseBtn.addEventListener('click', function() {
            count++;
            countValue.textContent = count;
        });
    }
    
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', function() {
            count--;
            countValue.textContent = count;
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            count = 0;
            countValue.textContent = count;
        });
    }

    // Feedback form functionality
    const feedbackForm = document.querySelector('.feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('feedback-name').value;
            const email = document.getElementById('feedback-email').value;
            const message = document.getElementById('feedback-message').value;
            
            alert(`Cảm ơn bạn ${name} đã gửi phản hồi!\n\nEmail: ${email}\nNội dung: ${message}`);
            feedbackForm.reset();
        });
    }

    // Login form functionality
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            alert(`Đăng nhập với:\nTên đăng nhập: ${username}`);
            loginForm.reset();
        });
    }

    // Register form functionality
    const registerForm = document.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('reg-confirm-password').value;
            
            if (password !== confirmPassword) {
                alert('Mật khẩu xác nhận không khớp!');
                return;
            }
            
            const username = document.getElementById('reg-username').value;
            const email = document.getElementById('reg-email').value;
            
            alert(`Đăng ký thành công!\n\nTên đăng nhập: ${username}\nEmail: ${email}`);
            registerForm.reset();
        });
    }
});

// Helper function to convert hex to RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

