let nickName;
let birthDate;

document.getElementById("nameBtn").onclick = function(){
    nickName = document.getElementById("nameInput").value;
}

document.getElementById("birthDate").onclick = function(){
    birthDate = document.getElementById("birthInput").value;
}

let age = 2026 - birthDate;
let randomId = Math.floor(Math.random() * 9000) + 1000; // Kode 4 digit

let initial = nickName.slice(0, 3).toUpperCase();

if (age >= 18) {
    let status = (umur > 30) ? "SENIOR" : "JUNIOR";
    console.log(`ID Generated: ${initial}-${randomId}`);
    console.log(`Status: ${status}`);
} else {
    console.log("Maaf, Anda terlalu muda untuk ID ini.");
}