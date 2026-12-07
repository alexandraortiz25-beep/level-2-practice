// Week 7 Day 4: Cards for my list (Tailwind)
// First: copy ALL your code from week-7/day-1-your-turn/script.js
// and paste it at the bottom of this file, under these steps.
// The Stuck? boxes are on the Moodle page.

// Step 1: one card per result
//   - Make a function called makeCard that takes item.
//   - Inside it: make name (books: item.title, actors: item.person.name).
//   - Make a div called card with the classes: bg-white rounded-xl shadow p-4
//   - Picture, only if it exists (see the table on Moodle). Classes:
//       w-full h-64 object-cover rounded-lg mb-3
//   - The name in an h2. Classes: text-lg font-semibold
//   - The info line in a p. Classes: text-sm text-slate-500
//   - Move your ★ Add button code from search() into makeCard. Classes:
//       mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100
//   - Put the h2, p and button inside card. Last line: return card.
//   - In search(), replace everything inside your forEach with:
//       results.appendChild(makeCard(item));

// Step 2: a grid (in index.html, not here)
//   - Give <div id="results"> the classes: grid gap-4 sm:grid-cols-2 lg:grid-cols-3

// Step 3: on my list = gold ring
//   - In makeCard, right after the card's classes:
//       if myList includes name, card.classList.add("ring-2", "ring-amber-400")
//   - In the ★ Add click, after addToList(name), add the same two classes.
//   - In showList(), delete the Bootstrap className line.
// Week 7 Day 2: YOUR list. Same 4 steps as the TV/Movie Journal, your own code.
// More help and Stuck? boxes are on the Moodle page.

const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];

// Search for books
async function search() {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(searchBox.value)}&limit=10`;

    const response = await fetch(url);
    const data = await response.json();

    const items = data.docs;

    results.textContent = "";

    items.forEach(item => {
    results.appendChild(makeCard(item));
    });
}

// Create one card for each book
function makeCard(item) {
    const name = item.title;

    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow p-4";

if (item.cover_i) {
    const picture = document.createElement("img");
    picture.src = `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`;
    picture.alt = name;
    picture.className = "w-full h-64 object-cover rounded-lg mb-3";
    card.appendChild(picture);
}

const title = document.createElement("h2");
title.className = "text-lg font-semibold";
title.textContent = name;

card.appendChild(title);

const addButton = document.createElement("button");
addButton.textContent = "★ Add";
addButton.className = "mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100";

if (myList.includes(name)) {
    card.classList.add("ring-2", "ring-amber-400");
}

addButton.addEventListener("click", () => {
    addToList(name);
    card.classList.add("ring-2", "ring-amber-400");
});

card.appendChild(addButton);

return card;
}

searchButton.addEventListener("click", search);

// Add books to my list
function addToList(name) {
myList.push(name);

localStorage.setItem("myList", JSON.stringify(myList));

showList();
}

// Display my list
function showList() {
myListBox.textContent = "";

myList.forEach(name => {
const row = document.createElement("li");
row.textContent = name;

myListBox.appendChild(row);
});
}

// Clear my list
clearButton.addEventListener("click", () => {
myList = [];
localStorage.removeItem("myList");
showList();
});

// Load saved list
const saved = localStorage.getItem("myList");

if (saved) {
myList = JSON.parse(saved);
}

showList();


// DAY 4 - NOTES FORM

const noteName = document.getElementById("note-name");
const noteStars = document.getElementById("note-stars");
const noteText = document.getElementById("note-text");
const noteSaveButton = document.getElementById("note-save");
const notesBox = document.getElementById("notes");

let notes = [];

// Save a note
function saveNote() {
const note = {
name: noteName.value,
stars: Number(noteStars.value),
text: noteText.value
};

notes.unshift(note);

localStorage.setItem("notes", JSON.stringify(notes));

showNotes();
}

noteSaveButton.addEventListener("click", saveNote);

// Display saved notes
function showNotes() {
notesBox.textContent = "";

notes.forEach(function(note) {
const card = document.createElement("div");
card.className = "bg-white rounded-xl shadow p-4";

const title = document.createElement("h3");
title.textContent = note.name;

const stars = document.createElement("p");
stars.textContent = "★".repeat(note.stars);

const text = document.createElement("p");
text.textContent = note.text;

card.appendChild(title);
card.appendChild(stars);
card.appendChild(text);

notesBox.appendChild(card);
});
}

// Load saved notes
const savedNotes = localStorage.getItem("notes");

if (savedNotes) {
notes = JSON.parse(savedNotes);
showNotes();
}