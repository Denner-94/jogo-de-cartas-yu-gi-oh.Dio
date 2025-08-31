// Seleciona todas as cartas
const cards = document.querySelectorAll(".card");
const selectedCardDiv = document.getElementById("selected-card");

// Função para selecionar a carta
cards.forEach(card => {
  card.addEventListener("click", () => {
    const cardName = card.getAttribute("data-name");
    const cardSrc = card.getAttribute("src");

    // Exibe a carta selecionada no campo de batalha
    selectedCardDiv.innerHTML = `
      <div>
        <h3>${cardName}</h3>
        <img src="${cardSrc}" alt="${cardName}">
      </div>
    `;
  });
});
