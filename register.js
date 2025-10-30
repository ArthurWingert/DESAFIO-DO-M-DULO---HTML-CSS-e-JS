document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("cardscontainer");
  const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

  if (cadastros.length === 0) {
    container.innerHTML = "<p>Nenhum cadastro encontrado.</p>";
    return;
  }

  cadastros.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <div class="card-header">
          <h3>${item.petsname}</h3>
          <p><strong>Data do atendimento:</strong> ${item.servicedata}</p>
        </div>

        <div class="card-details hidden">
          <p><strong>Porte:</strong> ${item.mien}</p>
          <p><strong>Idade:</strong> ${item.age} anos</p>
          <hr>
          <p><strong>Tutor:</strong> ${item.guardian}</p>
          <p><strong>Telefone:</strong> ${item.telephone}</p>
          <p><strong>Endereço:</strong> ${item.address}</p>
        </div>
      `;

    const header = card.querySelector(".card-header");

    header.addEventListener("click", () => {
      const details = card.querySelector(".card-details");

      if (!details.classList.contains("hidden")) {
        details.classList.add("hidden");
        return;
      }

      document.querySelectorAll(".card-details").forEach((el) => {
        el.classList.add("hidden");
      });

      details.classList.remove("hidden");
    });

    container.appendChild(card);
  });
});
