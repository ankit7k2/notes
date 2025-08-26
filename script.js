const notesContainer = document.querySelector(".notes-container");
const createNoteButton = document.querySelector(".btn");

function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("notes") || "";
}
showNotes();

function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML);
}

createNoteButton.addEventListener("click", () => {
    const inputBox = document.createElement("div");
    const img = document.createElement("img");

    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", "true");

    img.src = "images/delete.png";
    img.alt = "Delete Icon";
    img.addEventListener("click", () => {
        inputBox.remove();
        updateStorage();
    });

    inputBox.appendChild(img);
    notesContainer.appendChild(inputBox);

    inputBox.addEventListener("keyup", updateStorage);
});

document.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
});
