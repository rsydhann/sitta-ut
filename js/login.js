const formLogin = document.getElementById("loginForm");

formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const pengguna = dataPengguna.find(function(user) {
        return user.email === email && user.password === password;
    });

    if (pengguna) {
        alert("Login berhasil");
        localStorage.setItem("userLogin", JSON.stringify(pengguna));
        window.location.href = "dashboard.html";
    } else {
        alert("Email atau password salah");
    }
});

function bukaModal(id) {
    document.getElementById(id).style.display = "flex";
}

function tutupModal(id) {
    document.getElementById(id).style.display = "none";
}

// Tutup modal jika klik di luar box
document.querySelectorAll(".modal-overlay").forEach(function(overlay) {
    overlay.addEventListener("click", function(e) {
        if (e.target === overlay) {
            overlay.style.display = "none";
        }
    });
});