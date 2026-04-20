//DO NOT CHANGE ANYTHING IN THIS FILE//

// This file renders the full flashcard set with navigation and shuffle controls.
import { renderCardForm } from "./createCard.js";
import { shuffle } from "./shuffle.js";
import { createToggleButton } from "./utilityRenderFunctions.js";

// Renders one side of a flashcard
const renderSide = (text, className) => {
  const div = document.createElement("div");
  const p = document.createElement("p");
  p.textContent = text;
  div.className = className;
  div.append(p);
  return div;
};

// Generates the flashcard DOM element
const generateFlashCard = (card) => {
  const termSide = renderSide(card.term, "term");
  const descriptionSide = renderSide(card.description, "description");

  const innerCard = document.createElement("div");
  innerCard.className = "innerCard";
  innerCard.append(termSide, descriptionSide);

  const cardContainer = document.createElement("div");
  cardContainer.className = "cardContainer";
  cardContainer.append(innerCard);

  return cardContainer;
};

// Renders the flashcards page: one card at a time with next/prev navigation
const renderFlashCards = (set, index = 0) => {
  const main = document.querySelector("main");
  main.innerHTML = "";

  const container = document.createElement("div");
  container.className = "cardPageContainer";

  if (set.length !== 0) {
    const currentCard = generateFlashCard(set[index]);

    const previousBtn = createNavigationButton("Previous", () => {
      index = index > 0 ? index - 1 : set.length - 1;
      renderFlashCards(set, index);
    });

    const nextBtn = createNavigationButton("Next", () => {
      index = index < set.length - 1 ? index + 1 : 0;
      renderFlashCards(set, index);
    });

    const nextAndPrevBtn = document.createElement("div");
    nextAndPrevBtn.append(previousBtn, nextBtn);
    nextAndPrevBtn.className = "nextAndPrevBtnContainer";

    container.append(currentCard, nextAndPrevBtn);
  }

  const form = renderCardForm(set);
  form.className = "notVisible";

  const addCardBtn = createToggleButton("Add New Card", form);
  addCardBtn.setAttribute("data-cy", "toggle_form");

  const shuffleBtn = document.createElement("button");
  shuffleBtn.textContent = "Shuffle Cards";
  shuffleBtn.addEventListener("click", () => shuffleCards(set));

  container.append(shuffleBtn, addCardBtn, form);
  main.append(container);
};

// Creates a navigation button with an onClick handler
const createNavigationButton = (text, onClick) => {
  const btn = document.createElement("button");
  btn.textContent = text;
  btn.addEventListener("click", onClick);
  return btn;
};

// Shuffles the cards and re-renders
const shuffleCards = (set) => {
  const shuffledCards = shuffle(set);
  renderFlashCards(shuffledCards);
};

export { renderSide, generateFlashCard, renderFlashCards };
