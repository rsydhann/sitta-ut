// Greeting berbasis waktu
const jam = new Date().getHours();
let waktu = "";

if (jam >= 5 && jam < 12) {
    waktu = "Selamat Pagi";
} else if (jam >= 12 && jam < 15) {
    waktu = "Selamat Siang";
} else if (jam >= 15 && jam < 19) {
    waktu = "Selamat Sore";
} else {
    waktu = "Selamat Malam";
}

const userLogin = JSON.parse(localStorage.getItem("userLogin"));

if (userLogin) {
    document.getElementById("greeting").innerText = waktu + ", " + userLogin.nama;

    const inisial = userLogin.nama.split(" ").map(k => k[0]).join("").substring(0, 2).toUpperCase();
    const avatarEl = document.getElementById("avatarInitial");
    if (avatarEl) avatarEl.innerText = inisial;
} else {
    document.getElementById("greeting").innerText = waktu + "!";
}

// Stat cards
document.getElementById("statTotalBA").innerText = dataBahanAjar.length;

const statusAktif = ["Dalam Perjalanan", "Dikirim"];
const totalKirim = Object.values(dataTracking).filter(d => statusAktif.includes(d.status)).length;
document.getElementById("statKirimBerjalan").innerText = totalKirim;
function toggleDropdown(event) {
    event.preventDefault();
    const li = event.currentTarget.parentElement;
    li.classList.toggle("open");
}