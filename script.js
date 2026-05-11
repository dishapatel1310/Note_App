
let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  const container = document.getElementById("notesContainer");
  container.innerHTML = "";

  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.classList.add("note");

    div.innerHTML = `
      <textarea oninput="updateNote(${index}, this.value)">${note}</textarea>
      <button class="delete-btn" onclick="deleteNote(${index})">🗑️</button>
    `;

    container.appendChild(div);
  });
}

function addNote() {
  notes.push("");
  saveNotes();
  renderNotes();
}

function updateNote(index, value) {
  notes[index] = value;
  saveNotes();
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  renderNotes();
}

renderNotes();
