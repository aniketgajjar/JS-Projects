// ===== NOTES APP =====

const noteInput = document.getElementById("noteInput");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const notesContainer = document.getElementById("notesContainer");

// Load notes
let notes = JSON.parse(localStorage.getItem("notes")) || [];
showNotes();

// Save note
saveNoteBtn.addEventListener("click", () => {
    const noteText = noteInput.value.trim();

    if (noteText === "") return;

    notes.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notes));

    noteInput.value = "";
    showNotes();
});

// Show notes
function showNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "note";
        div.innerHTML = `
            <p>${note}</p>
            <button onclick="deleteNote(${index})">🗑️</button>
        `;
        notesContainer.appendChild(div);
    });
}

// Delete note
function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    showNotes();
}