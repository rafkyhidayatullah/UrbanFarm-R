
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  const scriptURL = "https://script.google.com/macros/s/AKfycbwiEIlrimFpT0QED3a2Xgvo2P3KVN_MYJoiIvS1l3fvMW4kvGaX8839DhhqQt05DeNe/exec";

  form?.addEventListener("submit", async event => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      feedback.textContent = "Periksa kembali isian yang wajib dilengkapi.";
      feedback.style.color = "#a34d3d";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;

    const formData = {
      name: form.elements["name"].value.trim(),
      email: form.elements["email"].value.trim(),
      topic: form.elements["topic"].value,
      message: form.elements["message"].value.trim()
    };

    try {
      submitButton.disabled = true;
      submitButton.textContent = "Mengirim...";
      feedback.textContent = "Sedang mengirim pesan...";
      feedback.style.color = "#4f8959";

      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(formData)
      });

      feedback.textContent = "Pesan berhasil dikirim. Terima kasih atas masukanmu!";
      feedback.style.color = "#4f8959";

      form.reset();

    } catch (error) {
      console.error("Gagal mengirim quotation:", error);

      feedback.textContent = "Pesan gagal dikirim. Silakan coba kembali.";
      feedback.style.color = "#a34d3d";

    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonText;
    }
  });
});
