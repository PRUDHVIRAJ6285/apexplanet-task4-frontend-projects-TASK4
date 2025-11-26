document.addEventListener('DOMContentLoaded', () => {
  const titleInput = document.getElementById('title');
  const contentInput = document.getElementById('content');
  const addNoteBtn = document.getElementById('addNote');
  const noteList = document.getElementById('noteList');

  let notes = JSON.parse(localStorage.getItem('notes')) || [];

  function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
  }

  function renderNotes() {
    noteList.innerHTML = '';

    if (notes.length === 0) {
      noteList.innerHTML = '<li class="empty">No notes yet. Add one above.</li>';
      return;
    }

    notes.forEach((note, index) => {
      const li = document.createElement('li');

      const contentDiv = document.createElement('div');
      contentDiv.className = 'note-content';
      contentDiv.innerHTML = `
        <div class="title">${note.title}</div>
        <div class="content">${note.content}</div>
      `;

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete';
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => {
        notes.splice(index, 1);
        saveNotes();
        renderNotes();
      });

      li.appendChild(contentDiv);
      li.appendChild(deleteBtn);
      noteList.appendChild(li);
    });
  }

  function addNote() {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) {
      alert('Please enter both title and content.');
      return;
    }

    notes.push({ title, content });
    saveNotes();
    renderNotes();
    titleInput.value = '';
    contentInput.value = '';
  }

  addNoteBtn.addEventListener('click', addNote);
  renderNotes();
});
