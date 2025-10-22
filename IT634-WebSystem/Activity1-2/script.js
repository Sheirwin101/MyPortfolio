document.addEventListener("DOMContentLoaded", function() {
    const btnAboutMe = document.getElementById("btn-aboutme");
    const infoDiv = document.getElementById("info");

    btnAboutMe.addEventListener("click", function() {
        if (infoDiv.classList.contains("hide")) {
            infoDiv.classList.remove("hide");
            btnAboutMe.textContent = "SHOW LESS";
        } else {
            infoDiv.classList.add("hide");
            btnAboutMe.textContent = "ABOUT ME";
        }
    });
});