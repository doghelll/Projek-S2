// ambil data
let data = JSON.parse(localStorage.getItem("DATA_USER")) || {};

let name = data.name || "-";
let height = parseFloat(data.height) || 0;
let weight = parseFloat(data.weight) || 0;

// tampilkan profil
document.querySelector(".nama").innerText = name;
document.getElementById("tinggi").innerText = height + " cm";
document.getElementById("berat").innerText = weight + " kg";

// hitung IMT
let imt = 0;
if (height > 0 && weight > 0) {
    imt = weight / ((height / 100) ** 2);
}

// kategori
let kategori = "";
if (imt < 18.5) kategori = "Kurus";
else if (imt < 25) kategori = "Normal";
else if (imt < 30) kategori = "Gemuk";
else kategori = "Obesitas";

// tampilkan IMT
document.getElementById("imt").innerHTML =
imt.toFixed(1) + " <span class='unitangka'>(" + kategori + ")</span>";



// ======================= HISTORY =======================
let history = JSON.parse(localStorage.getItem("HISTORY_IMT")) || [];

// tanggal sekarang
let tanggal = new Date().toLocaleString();

// cegah duplikat (opsional simpel)
if (!history.length || history[history.length - 1].imt !== imt.toFixed(1)) {
    history.push({
        nama: name,
        imt: imt.toFixed(1),
        kategori: kategori,
        tanggal: tanggal
    });
}

localStorage.setItem("HISTORY_IMT", JSON.stringify(history));

// tampilkan riwayat
let list = document.getElementById("riwayat");
list.innerHTML = "";

for (let i = history.length - 1; i >= 0; i--) {
    let item = document.createElement("li");
    item.innerText =
    `${history[i].tanggal} - ${history[i].nama} (${history[i].imt}) - ${history[i].kategori}`;
    list.appendChild(item);
}