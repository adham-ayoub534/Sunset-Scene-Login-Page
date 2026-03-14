window.onload = function() {
    const sun = document.getElementById('sun');
    const formBox = document.getElementById('formBox');

    // 1. تبدأ الشمس بالنزول ببطء بعد لحظة من التحميل
    setTimeout(() => {
        sun.classList.add('set');
        
        // 2. يظهر صندوق التسجيل بعد مرور 3 ثواني من حركة الشمس
        setTimeout(() => {
            formBox.classList.add('show');
        }, 3000);
        
    }, 500);
};

// وظائف التبديل بين الدخول والإنشاء
function showRegister() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}