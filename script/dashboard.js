let ProfilePic = document.getElementById("profile-picture");

let savedImage = localStorage.getItem("profilePic");

if (savedImage) {
    ProfilePic.src = savedImage;
}

