const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const orderForm = document.getElementById("orderForm");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
  });
}

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    item.classList.toggle("active");
  });
});

const imageUpload = document.getElementById("imageUpload");
const beforePreview = document.getElementById("beforePreview");
const afterPreview = document.getElementById("afterPreview");

if (imageUpload && beforePreview && afterPreview) {
  imageUpload.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {
      const imageUrl = event.target.result;

      beforePreview.innerHTML = `
        <img src="${imageUrl}" alt="Imagem original enviada">
      `;

      afterPreview.classList.add("has-image");
      afterPreview.innerHTML = `
        <img src="${imageUrl}" alt="Prévia animada com IA">
        <div class="video-glow"></div>
        <div class="play-button">▶</div>
      `;
    };

    reader.readAsDataURL(file);
  });
}

if (orderForm) {
  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const whatsapp = document.getElementById("whatsapp").value.trim();
    const empresa = document.getElementById("empresa").value.trim();
    const segmento = document.getElementById("segmento").value.trim();
    const servico = document.getElementById("servico").value;
    const descricao = document.getElementById("descricao").value.trim();
    const fotos = document.getElementById("fotos").value;

    const mensagem = `Olá, vim pelo site da Vyzmora e quero uma análise.

Nome: ${nome}
WhatsApp: ${whatsapp}
Empresa: ${empresa}
Segmento: ${segmento}
Serviço escolhido: ${servico}
Descrição da ideia: ${descricao}
Já tenho fotos?: ${fotos}`;

    const numeroVyzmora = "5511961436814";
    const url = `https://wa.me/${numeroVyzmora}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");
  });
}