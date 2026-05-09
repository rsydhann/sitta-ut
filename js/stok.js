const tbody = document.querySelector("#tableStok tbody");
const btnTambah = document.getElementById("btnTambah");

// 1. Fungsi untuk menampilkan data ke tabel
function tampilkanStok() {
    tbody.innerHTML = "";
    dataBahanAjar.forEach(function(item) {
        tbody.innerHTML += `
            <tr>
                <td>${item.kodeBarang}</td>
                <td>${item.namaBarang}</td>
                <td>${item.jenisBarang}</td>
                <td>${item.edisi}</td>
                <td>${item.stok}</td>
            </tr>
        `;
    });
}

// 2. Logika Klik Tombol Tambah Stok
btnTambah.addEventListener("click", function() {
    // Ambil nilai dari input form
    const kode = document.getElementById("kodeBuku").value;
    const nama = document.getElementById("namaBuku").value;
    const stokBaru = document.getElementById("stokBuku").value;

    // Validasi sederhana: jangan sampai kosong
    if (kode === "" || nama === "" || stokBaru === "") {
        alert("Semua field harus diisi!");
        return;
    }

    // Buat objek data baru
    const dataBaru = {
        kodeBarang: kode,
        namaBarang: nama,
        jenisBarang: "BMP", // Default atau bisa ditambah input jenis di HTML
        edisi: "1",         // Default atau bisa ditambah input edisi di HTML
        stok: parseInt(stokBaru)
    };

    // Masukkan ke array dataBahanAjar (array ini ada di data.js)
    dataBahanAjar.push(dataBaru);

    // Refresh tabel agar data baru muncul
    tampilkanStok();

    // Kosongkan kembali input form
    document.getElementById("kodeBuku").value = "";
    document.getElementById("namaBuku").value = "";
    document.getElementById("stokBuku").value = "";
    
    alert("Data berhasil ditambahkan!");
});

// Jalankan fungsi tampilkan pertama kali saat halaman dibuka
tampilkanStok();