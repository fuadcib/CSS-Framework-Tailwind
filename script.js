// ================= LOGIN =================

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "123") {

        window.location.href = "dashboard.html";

    } else {

        document.getElementById("hasil").innerHTML =
            "Username atau Password Salah";

    }

}


// ================= JAM =================

function updateJam() {

    let sekarang = new Date();

    let jam = sekarang.toLocaleTimeString();

    let tanggal = sekarang.toLocaleDateString("id-ID", {

        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"

    });

    if (document.getElementById("jam")) {

        document.getElementById("jam").innerHTML = jam;

    }

    if (document.getElementById("tanggal")) {

        document.getElementById("tanggal").innerHTML = tanggal;

    }

}

setInterval(updateJam, 1000);

updateJam();


// ================= SENSOR =================

function updateSensor() {

    let suhu = Math.floor(Math.random() * 10) + 25;

    let kelembaban = Math.floor(Math.random() * 30) + 50;

    let cahaya = Math.floor(Math.random() * 500) + 300;

    if (document.getElementById("suhu")) {

        document.getElementById("suhu").innerHTML =
            suhu + "°C";

    }

    if (document.getElementById("kelembaban")) {

        document.getElementById("kelembaban").innerHTML =
            kelembaban + "%";

    }

    if (document.getElementById("cahaya")) {

        document.getElementById("cahaya").innerHTML =
            cahaya + " Lux";

    }

}

setInterval(updateSensor, 2000);

updateSensor();


// ================= LOG =================

function tambahLog(pesan) {

    let log = document.getElementById("log");

    if (log) {

        let waktu = new Date().toLocaleTimeString();

        if (log.innerHTML === "Belum ada aktivitas.") {

            log.innerHTML = "";

        }

        log.innerHTML +=
            "<p>" +
            waktu +
            " - " +
            pesan +
            "</p>";

    }

}


// ================= STATUS =================

let lampu = false;
let pompa = false;
let kipas = false;

function updateStatus() {

    let status = document.getElementById("statusSistem");

    if (!status) return;

    if (lampu || pompa || kipas) {

        status.innerHTML = "🟢 ONLINE";

        status.className =
            "text-3xl font-bold text-green-300";

    } else {

        status.innerHTML = "🟡 STANDBY";

        status.className =
            "text-3xl font-bold text-yellow-300";

    }

}


// ================= LAMPU =================

function toggleLampu(on) {

    lampu = on;

    tambahLog("Lampu " + (on ? "ON" : "OFF"));

    updateStatus();

}


// ================= POMPA =================

function togglePompa(on) {

    pompa = on;

    tambahLog("Pompa " + (on ? "ON" : "OFF"));

    updateStatus();

}


// ================= KIPAS =================

function toggleKipas(on) {

    kipas = on;

    tambahLog("Kipas " + (on ? "ON" : "OFF"));

    updateStatus();

}


updateStatus();