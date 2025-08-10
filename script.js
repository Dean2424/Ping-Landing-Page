const input = document.getElementById("email-address");
const submitBtn = document.getElementById("submit-btn");
const errorText = document.getElementById("error-text");


submitBtn.addEventListener("click", function () {
    if (input.value.trim() === "") {
        input.classList.add("error");
        errorText.style.display = "block";
    } else {
        input.classList.remove("error");
        errorText.style.display = "none";
        alert("Form submitted with: " + input.value);
    }
});