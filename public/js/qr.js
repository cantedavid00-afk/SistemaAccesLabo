document.addEventListener("DOMContentLoaded", () => {
    const resultElem = document.getElementById("result");
    const qr = new Html5Qrcode("reader");
  
    qr.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      (decodedText) => {
        resultElem.textContent = decodedText;
        qr.stop();
      }
    );
  });
  