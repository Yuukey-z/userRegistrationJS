let nickName;
let birthYear;

document.getElementById("dataBtn").onclick = function(){
    const nickName = document.getElementById("nameInput").value;
    const birthYear = document.getElementById("birthInput").value;

    let age = 2026 - birthYear;
    let randomId = Math.floor(Math.random() * 9000) + 1000; // Kode 4 digit

    let initial = nickName.slice(0,3).toUpperCase();

    if (age >= 18) {
        let status = (age > 30) ? "SENIOR" : "JUNIOR";
        const idResult = `ID Generated: ${initial}-${randomId}`;
        const occupationStatus = `Status: ${status}`;
        document.getElementById("idResult").textContent = idResult;
        document.getElementById("occupationStatus").textContent = occupationStatus;
    } else {
        document.getElementById("idResult").textContent = "";
        document.getElementById("occupationStatus").textContent = "Sorry, you do not meet the requirement to get an ID";
    }
}



