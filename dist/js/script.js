// EDITÁ ESTE NÚMERO: código de país + código de área + número, sin +, espacios ni guiones.
    const WHATSAPP_NUMBER = "5491131235779";
    const WHATSAPP_MESSAGE = "Hola, quisiera recibir información sobre las clases.";
    const whatsappLink = document.getElementById("whatsapp-link");
    whatsappLink.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
    document.getElementById("year").textContent = new Date().getFullYear();


    const TRACKING_URL = "https://script.google.com/macros/s/AKfycbx-n2xbfakyQCb8Kk1DDovQkxY48W-SHB0R0XgMBM-WnNo5Bt_r9g9sTL3EriNyviZBTQ/exec";

  function registrarEvento(evento) {
    fetch(TRACKING_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify({ evento: evento })
    });
  }

  registrarEvento("visita_pagina");

  whatsappLink?.addEventListener("click", () => {
    registrarEvento("click_whatsapp");
  });
