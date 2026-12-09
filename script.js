
const cats = [
  {
    name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300"
  },
  {
    name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301"
  },
  {
    name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302"
  },
  {
    name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303"
  },
  {
    name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304"
  },
  {
    name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305"
  }
];

const cardsContainer = document.querySelector(".cards");
const adoptedCount = document.querySelector("#adopted-count");
const filterAll = document.querySelector("#filter-all");
const filterKittens = document.querySelector("#filter-kittens");
const filterAvailable = document.querySelector("#filter-available");

console.log(cardsContainer);
console.log(adoptedCount);
console.log(`${cats.length} chats à adopter`);

function updateAdoptedCount() {
  const adoptedCats = cats.filter((cat) => cat.isAdopted);
  const count = adoptedCats.length;
  const unit = count > 1 ? "chats adoptés" : "chat adopté";

  adoptedCount.textContent = `${count} ${unit}`;
}

function changeButton(card, button, cancelButton, cat) {
  if (cat.isAdopted) {
    button.textContent = "Adopté ✓";
    button.style.backgroundColor = "#84fc50";
    button.disabled = true;
    cancelButton.style.backgroundColor = "#FF4B4B";
    cancelButton.style.color = "#FFFFFF";
    cancelButton.disabled = false;
    cancelButton.hidden = false;
    setTimeout(() => {
      button.hidden = true;
    }, 3000);
  } else {
    button.textContent = "Adopter";
    button.style.backgroundColor = "";
    button.disabled = false;
    button.hidden = false;
    cancelButton.disabled = true;
    cancelButton.hidden = true;
  }
}

function createCard(cat) {
  const card = document.createElement("figure");
  const cardImg = document.createElement("img");
  const cardBody = document.createElement("figcaption");
  const textContent = document.createElement("h2");
  const cardAge = document.createElement("p");
  const cardButton = document.createElement("button");
  const cancelButton = document.createElement("button");
  const unit = cat.age > 1 ? "ans" : "an";

  card.classList.add("card");
  cardImg.classList.add("card-img");
  cardBody.classList.add("card-body");
  textContent.classList.add("card-title");
  cardAge.classList.add("card-age");
  cardButton.classList.add("card-button");
  cancelButton.classList.add("card-button");

  cardImg.src = cat.picture;
  cardImg.alt = cat.name;

  textContent.textContent = cat.name;
  cardAge.textContent = `${cat.age} ${unit}`;
  cardButton.textContent = "Adopter";
  cancelButton.textContent = "Annuler";

  card.appendChild(cardImg);
  card.appendChild(cardBody);
  cardBody.appendChild(textContent);
  cardBody.appendChild(cardAge);
  cardBody.appendChild(cardButton);
  cardBody.appendChild(cancelButton);

  cardButton.addEventListener("click", () => {
    cat.isAdopted = true;
    changeButton(card, cardButton, cancelButton, cat);
    updateAdoptedCount();
  });

  cancelButton.addEventListener("click", () => {
    cat.isAdopted = false;
    changeButton(card, cardButton, cancelButton, cat);
    updateAdoptedCount();
  });

  changeButton(card, cardButton, cancelButton, cat);

  return card;
}

function renderCards(catList) {
  cardsContainer.textContent = "";

  catList.forEach((cat) => {
    cardsContainer.appendChild(createCard(cat));
  });
}

function setActiveFilter(button) {
  const filterButtons = document.querySelectorAll(".filter-button");

  filterButtons.forEach((filterButton) => {
    filterButton.classList.remove("active");
  });

  button.classList.add("active");
}

filterAll.addEventListener("click", () => {
  renderCards(cats);
  setActiveFilter(filterAll);
});

filterKittens.addEventListener("click", () => {
  const kittens = cats.filter((cat) => cat.age < 2);

  renderCards(kittens);
  setActiveFilter(filterKittens);
});

filterAvailable.addEventListener("click", () => {
  const availableCats = cats.filter((cat) => !cat.isAdopted);

  renderCards(availableCats);
  setActiveFilter(filterAvailable);
});

renderCards(cats);
updateAdoptedCount();
