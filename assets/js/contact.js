
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contact-form");
    if (!form) return; // ✅ prevents error on other pages

    const scriptURL = form.getAttribute("action");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(form);

        fetch(scriptURL, {
            method: "POST",
            body: formData
        })
        .then(() => {
            window.location.href = "thankyou.html";
        })
        .catch(error => {
            alert("Something went wrong! Try again.");
            console.error(error);
        });
    });
});
