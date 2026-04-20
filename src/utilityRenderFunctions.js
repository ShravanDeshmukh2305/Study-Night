// This file contains helper functions that create DOM elements.
// These functions help prevent code repetition across the application.

// Create a general element with specified text
const createElement = (elementType, text) => {
  const element = document.createElement(elementType);
  element.textContent = text;
  return element;
};

// Creates an image element with src and alt attributes
const createImage = (url, alt) => {
  const img = document.createElement("img");
  img.src = url;
  img.alt = alt;
  return img;
};

// Create a header element with specified text and data-cy attribute for testing
const createHeader = (headerType, text, dataCy) => {
  const header = document.createElement(headerType);
  header.textContent = text;
  header.setAttribute("data-cy", dataCy);
  return header;
};

// Create a button that toggles the visibility of the given element
const createToggleButton = (text, element) => {
  const button = document.createElement("button");
  button.textContent = text;
  button.addEventListener("click", () => {
    element.classList.toggle("notVisible");
  });
  return button;
};

// Helper function to create a label element
const createLabel = (text, htmlFor) => {
  const label = document.createElement("label");
  label.textContent = text;
  label.setAttribute("for", htmlFor);
  return label;
};

// Helper function to create a text input element
const createInput = (name) => {
  const input = document.createElement("input");
  input.type = "text";
  input.name = name;
  input.id = name;
  return input;
};

// Helper function to create a submit button input
const createSubmitButton = (value) => {
  const submit = document.createElement("input");
  submit.type = "submit";
  submit.value = value;
  return submit;
};

export {
  createElement,
  createImage,
  createHeader,
  createToggleButton,
  createLabel,
  createInput,
  createSubmitButton,
};
