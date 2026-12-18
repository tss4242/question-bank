// The name under which the questions are saved in this browser's localStorage.
const STORAGE_KEY = "interview-questions";

// Grab the parts of the page we need to work with.
const form = document.getElementById("add-form");
const input = document.getElementById("question-input");
const message = document.getElementById("message");
const list = document.getElementById("question-list");
const emptyNote = document.getElementById("empty-note");

// Load saved questions. Each one looks like { id: "abc", text: "Why PM?" }.
// If nothing is saved yet (or the saved data is broken), start with an empty list.
function loadQuestions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Save the whole list back to localStorage as text.
function saveQuestions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
}

let questions = loadQuestions();

// Redraw the list on the page from the `questions` array.
function render() {
  list.innerHTML = "";

  for (const question of questions) {
    const li = document.createElement("li");
    li.className = "item";

    const text = document.createElement("span");
    text.className = "item-text";
    text.textContent = question.text; // textContent shows it as plain text, never as code

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    // Tell screen-reader users which question this button deletes.
    deleteButton.setAttribute("aria-label", "Delete: " + question.text);
    deleteButton.addEventListener("click", () => deleteQuestion(question.id));

    li.append(text, deleteButton);
    list.append(li);
  }

  // Show the "No questions yet" note only when the list is empty.
  emptyNote.hidden = questions.length > 0;
}

// Runs when you press Enter in the box or click Add.
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser from reloading the page

  const text = input.value.trim(); // remove spaces at the start and end

  if (text === "") {
    message.textContent = "Please type a question first.";
    input.focus();
    return;
  }

  // Give each question a unique id so Delete removes exactly that one.
  questions.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2), text });
  saveQuestions();
  render();

  input.value = "";
  message.textContent = "";
  input.focus();
});

// Clear the warning as soon as you start typing again.
input.addEventListener("input", () => {
  message.textContent = "";
});

// Remove one question by its id, then save and redraw.
function deleteQuestion(id) {
  questions = questions.filter((question) => question.id !== id);
  saveQuestions();
  render();
  input.focus(); // put keyboard focus somewhere sensible after the button disappears
}

// Draw the saved questions when the page first opens.
render();
