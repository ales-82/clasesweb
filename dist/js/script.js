// EDITÁ ESTE NÚMERO: código de país + código de área + número, sin +, espacios ni guiones.
    const WHATSAPP_NUMBER = "5491131235779";
    const WHATSAPP_MESSAGE = "Hola, quisiera recibir información sobre las clases.";
    const whatsappLink = document.getElementById("whatsapp-link");
    whatsappLink.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
    document.getElementById("year").textContent = new Date().getFullYear();