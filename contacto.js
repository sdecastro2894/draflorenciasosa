// Evento para el formulario de contacto
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("contact-form").addEventListener("submit", function(event) {
        event.preventDefault();

        var formData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value
        };

        fetch("https://script.google.com/macros/s/AKfycbysg_rgQ3cK2q_tno7PLE5KR0LkHKhBhyHy-HEVL8n-vl0hssfIsaaE3kXYmfwjqgs/exec", {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        }).then(() => {
            alert("¡¡¡Mensaje enviado correctamente!!!");
            document.getElementById("contactForm").reset(); // Limpiar el formulario después del envío
        }).catch(error => console.error("Error:", error));
    });
});