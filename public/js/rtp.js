const socket = io();

// Renderizar la lista de productos en el div #list
function renderList(products) {
  const list = document.getElementById('list');
  if (!products || products.length === 0) {
    list.innerHTML = '<p><i>Sin productos…</i></p>';
    return;
  }

  list.innerHTML = products.map(p => `
    <div class="card">
      <div><strong>${p.title}</strong> — $${p.price} (id: ${p.id})</div>
      <div>Stock: ${p.stock} · Cat: ${p.category}</div>
      <div>${p.description ?? ''}</div>
    </div>
  `).join('');
}

socket.on('products:update', renderList);


document.getElementById('createForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  data.price = Number(data.price);
  data.stock = Number(data.stock);
  data.status = String(data.status).toLowerCase() !== 'false';
  data.thumbnails = data.thumbnails
    ? String(data.thumbnails).split(',').map(s => s.trim())
    : [];
  socket.emit('product:create', data);
  e.target.reset();
});


document.getElementById('deleteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const { id } = Object.fromEntries(new FormData(e.target));
  socket.emit('product:delete', id);
  e.target.reset();
});
