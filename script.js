let pinButtons = document.querySelectorAll(".pin-btn");
let menuAll = document.getElementById("menu-all");
let menuPinned = document.getElementById("menu-pinned");


function updatePinnedCount() {
  let pinnedCards = document.querySelectorAll(".card.pinned");
  document.getElementById("count-pinned").textContent = pinnedCards.length;
}


for (let button of pinButtons) {
  button.onclick = function () {
    let card = button.closest(".card");
    let cards = card.parentElement;

    if (card.classList.contains("pinned")) {
      card.classList.remove("pinned");
      button.classList.remove("active");
      cards.appendChild(card);

      if (menuPinned.classList.contains("active")) {
        card.style.display = "none";
      }
    } else {
      card.classList.add("pinned");
      button.classList.add("active");
      cards.prepend(card);
    }

    updatePinnedCount();
  };
}


menuPinned.onclick = function () {
  for (let card of document.querySelectorAll(".card")) {
    if (card.classList.contains("pinned")) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  }

  menuAll.classList.remove("active");
  menuPinned.classList.add("active");
};


menuAll.onclick = function () {
  for (let card of document.querySelectorAll(".card")) {
    card.style.display = "";
  }

  menuPinned.classList.remove("active");
  menuAll.classList.add("active");
};


updatePinnedCount();