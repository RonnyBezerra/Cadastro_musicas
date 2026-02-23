async function load(){
  const res = await fetch('/musicas');
  const data = await res.json();
  const tbody = document.getElementById('tbody');
  tbody.innerHTML = '';
  data.forEach(m => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${m.id}</td><td>${m.nome}</td><td>${m.genero}</td><td>${m.artista}</td>`;
    tbody.appendChild(tr);
  });
}
load();
