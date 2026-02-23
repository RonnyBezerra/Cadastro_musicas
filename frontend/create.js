const form = document.getElementById('form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const body = { nome: fd.get('nome'), genero: fd.get('genero'), artista: fd.get('artista') };
  const res = await fetch('/musicas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (res.ok) location.href = 'list.html';
  else alert('Erro ao salvar');
});
