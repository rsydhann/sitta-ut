const btnCari = document.getElementById("btnCari");

btnCari.addEventListener("click", function() {
    const nomorDO = document.getElementById("nomorDO").value;
    const hasil = dataTracking[nomorDO];

    if (hasil) {
        // ID harus sama persis dengan yang ada di <span> HTML
        document.getElementById("namaMahasiswa").innerText = hasil.nama;
        document.getElementById("statusPengiriman").innerText = hasil.status;
        document.getElementById("ekspedisi").innerText = hasil.ekspedisi;
        document.getElementById("tanggalKirim").innerText = hasil.tanggalKirim;
        document.getElementById("jenisPaket").innerText = hasil.paket;
        document.getElementById("totalPembayaran").innerText = hasil.total;

        const riwayatDiv = document.getElementById("riwayat");
        riwayatDiv.innerHTML = ""; // Hapus isi lama

        hasil.perjalanan.forEach(function(item) {
            riwayatDiv.innerHTML += `
                <div class="card-riwayat">
                    <small>${item.waktu}</small>
                    <p>${item.keterangan}</p>
                </div>
            `;
        });
    } else {
        alert("Nomor DO: " + nomorDO + " Tidak Ditemukan!");
    }
});