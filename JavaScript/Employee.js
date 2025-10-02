document.addEventListener("DOMContentLoaded", () => {
    const nameElement = document.getElementById("user-name");
    const storedName = localStorage.getItem("username");

    if (storedName) {
        nameElement.textContent = storedName;
       // localStorage.removeItem("username"); // Show once
    } else {
        nameElement.textContent = "مجتبى";
    }
});