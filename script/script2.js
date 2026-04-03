let ProfilePic = document.getElementById("profile-picture")
let InputPic = document.getElementById("input-picture")

InputPic.onchange = function (){
    let file = InputPic.files[0];
    let reader = new FileReader();

    reader.onload = function () {
        ProfilePic.src = reader.result;
        localStorage.setItem("profilePic", reader.result);
    };

    reader.readAsDataURL(file);
}

function simpan() {
    let data = JSON.parse(localStorage.getItem("DATA_USER")) || {};

    data.name = document.getElementById("name").value;
    data.height = document.getElementById("height").value;
    data.weight = document.getElementById("weight").value;
    data.motivation = document.getElementById("motivation").value;

    localStorage.setItem("DATA_USER", JSON.stringify(data));

    window.location.href = "result.html";
}