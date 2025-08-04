let isAdmin = false;
const supabase = supabase.createClient(
  'https://anfaapdtnvfqsegwdaqw.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFuZmFhcGR0bnZmcXNlZ3dkYXF3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxMTgwMjEsImV4cCI6MjA2OTY5NDAyMX0.WviGvLUCAFiDNI8fJd9jyMyUqoBXYD2ZEIjPMdh6Ruk'
);

function showHome() {
  document.getElementById('home-view').classList.remove('hidden');
  document.getElementById('admin-view').classList.add('hidden');
  document.getElementById('login-view').classList.add('hidden');
  document.getElementById('home-btn').classList.add('active');
  document.getElementById('admin-btn').classList.remove('active');
}

function showAdmin() {
  if (isAdmin) {
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('admin-view').classList.remove('hidden');
    document.getElementById('login-view').classList.add('hidden');
  } else {
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('login-view').classList.remove('hidden');
  }
  document.getElementById('home-btn').classList.remove('active');
  document.getElementById('admin-btn').classList.add('active');
}

function adminLogin() {
  const password = document.getElementById('admin-password').value.trim();
  if (password === 'admin123') {
    isAdmin = true;
    showAdmin();
  } else {
    alert('Incorrect password.');
  }
}

async function addNote() {
  const title = prompt("Enter note title:");
  if (!title) return;
  const { error } = await supabase.from('notes').insert([{ title }]);
  if (error) return alert("Failed to add note");
  alert("Note added");
  refreshNotes();
}

async function refreshNotes() {
  const { data, error } = await supabase.from('notes').select();
  const container = document.getElementById('notes-container');
  if (error || !data) {
    container.innerHTML = '<p>Error loading notes.</p>';
    return;
  }
  container.innerHTML = data.map(note => `<p>${note.title}</p>`).join('');
}

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('home-btn').addEventListener('click', showHome);
  document.getElementById('admin-btn').addEventListener('click', showAdmin);
  document.getElementById('add-content-btn').addEventListener('click', addNote);
  document.getElementById('refresh-btn').addEventListener('click', refreshNotes);
});
