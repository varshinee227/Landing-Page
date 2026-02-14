function selectDog(name) {
    document.getElementById("dogSelect").value = name;
    window.location.href = "#contact";
}

document.getElementById("adoptionForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("message").innerHTML = `
        <div style="
            background:#e6ffe6;
            padding:20px;
            border-radius:10px;
            margin-top:20px;
            box-shadow:0 0 10px rgba(0,0,0,0.1);
        ">
            <h2 style="color:green;">🎉 Thank You for Adopting!</h2>
            <p>Your adoption request has been successfully submitted.</p>
            <p>Our team will contact you soon via email or phone.</p>
            <p>Thank you for giving a dog a loving home 🐾❤️</p>
        </div>
    `;

    this.reset();
});