const API_URL = 'http://localhost:3000/notes';

document.addEventListener('DOMContentLoaded', getNotes);

async function getNotes() {

    const response = await fetch(API_URL);
    const result = await response.json();

    const list = document.getElementById('notes-list');
    list.innerHTML = '';

    result.data.forEach(note => {

        const card = document.createElement("div");
        card.className = "note-card";

        card.innerHTML = `
            <h3>${note.judul}</h3>
        `;

        card.addEventListener("click", () => {
            openModal(note.id, note.judul, note.isi, note.tanggal_dibuat);
        });

        list.appendChild(card);

    });

}

async function saveNote() {
    const id = document.getElementById('note-id').value;
    const judul = document.getElementById('judul').value;
    const isi = document.getElementById('isi').value;

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul, isi })
    });

    resetForm();
    getNotes();
}

async function deleteNote(id) {
    if (confirm('Yakin ingin menghapus catatan ini?')) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        getNotes();
    }
}

function editNote(id, judul, isi) {
    document.getElementById('note-id').value = id;
    document.getElementById('judul').value = judul;
    document.getElementById('isi').value = isi;
    document.getElementById('btn-simpan').innerText = 'Update Catatan';
    document.getElementById('btn-batal').style.display = 'inline-block';
}

function resetForm() {
    document.getElementById('note-id').value = '';
    document.getElementById('judul').value = '';
    document.getElementById('isi').value = '';
    document.getElementById('btn-simpan').innerText = 'Simpan Catatan';
    document.getElementById('btn-batal').style.display = 'none';
}

function openModal(id, judul, isi, tanggal){

document.getElementById("modal").style.display = "flex";

document.getElementById("modal-title").innerText = judul;

document.getElementById("modal-body").innerText = isi;

document.getElementById("modal-date").innerText =
new Date(tanggal).toLocaleString('id-ID');

document.getElementById("modal-edit").onclick =
() => {
    closeModal();
    editNote(id, judul, isi);
}

document.getElementById("modal-delete").onclick =
() => deleteNote(id);

}

function closeModal(){
document.getElementById("modal").style.display = "none";
}