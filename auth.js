document.addEventListener("DOMContentLoaded", () => {
    
    // --- XỬ LÝ TRANG ĐĂNG KÝ ---
    const registerForm = document.getElementById("register-form");
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault(); 
            
            const user = document.getElementById("reg-username").value.trim();
            const pass = document.getElementById("reg-password").value;
            const confirmPass = document.getElementById("reg-confirm-password").value;

            if (pass !== confirmPass) {
                alert("Mật khẩu nhập lại không khớp!");
                return; 
            }

            let users = JSON.parse(localStorage.getItem("f5_users")) || [];

            // Kiểm tra trùng lặp
            if (users.find(u => u.username === user)) {
                alert("Tên tài khoản đã tồn tại. Vui lòng chọn tên khác!");
                return;
            }

            // LƯU DỮ LIỆU: Lưu tài khoản và mật khẩu vào localStorage
            users.push({ username: user, password: pass });
            localStorage.setItem("f5_users", JSON.stringify(users));

            alert("Đăng ký thành công! Hãy đăng nhập nhé.");
            window.location.href = "dangnhap.html";
        });
    }

    // --- XỬ LÝ TRANG ĐĂNG NHẬP ---
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault(); 
            
            const user = document.getElementById("login-username").value.trim();
            const pass = document.getElementById("login-password").value;

            // Lấy dữ liệu từ localStorage ra kiểm tra
            let users = JSON.parse(localStorage.getItem("f5_users")) || [];
            const matchedUser = users.find(u => u.username === user && u.password === pass);

            if (matchedUser) {
                // NẾU KHỚP: Lưu trạng thái "Đã đăng nhập"
                localStorage.setItem("f5_loggedInUser", user);
                alert("Đăng nhập thành công!");
                window.location.href = "index.html"; // Trở về trang chủ
            } else {
                alert("Sai tên tài khoản hoặc mật khẩu!");
            }
        });
    }
});