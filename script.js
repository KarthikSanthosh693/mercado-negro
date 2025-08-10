document.addEventListener('DOMContentLoaded', () => {
  const itemsEl = document.getElementById('items');
  const emptyEl = document.getElementById('empty');
  const modal = document.getElementById('modal');
  const openAdd = document.getElementById('openAdd');
  const closeModal = document.getElementById('closeModal');
  const cancelBtn = document.getElementById('cancel');
  const addForm = document.getElementById('addForm');
  const search = document.getElementById('search');
  const whispers = document.getElementById('whispers');

  async function fetchItems(q='') {
    try {
      const res = await fetch('/api/items?q=' + encodeURIComponent(q));
      const data = await res.json();
      renderItems(data);
    } catch (err) {
      console.error('fetch error', err);
    }
  }

  function renderItems(list) {
    itemsEl.innerHTML = '';
    if (!list || list.length === 0) {
      emptyEl.style.display = 'block';
      return;
    }
    emptyEl.style.display = 'none';
    list.forEach(it => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>🩸 ${escapeHtml(it.title)}</h3>
        <p>${escapeHtml(it.description)}</p>
        <div style="margin-top:10px;color:#ffdede;"><strong>${escapeHtml(it.price)}</strong> • ${escapeHtml(it.category)}</div>
      `;
      
      card.addEventListener('mouseenter', () => card.style.filter = 'hue-rotate(-10deg) saturate(1.1)');
      card.addEventListener('mouseleave', () => card.style.filter = '');
      itemsEl.appendChild(card);
    });
  }


  function escapeHtml(s){ if(!s) return ''; return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'); }

 
  openAdd.addEventListener('click', ()=> modal.classList.remove('hidden'));
  closeModal.addEventListener('click', ()=> modal.classList.add('hidden'));
  cancelBtn.addEventListener('click', ()=> modal.classList.add('hidden'));

  addForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(addForm);
    const body = Object.fromEntries(fd.entries());
    try {
      await fetch('/api/items', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(body) });
      addForm.reset();
      modal.classList.add('hidden');
      fetchItems();
      pushWhisper(`A new listing appeared: "${body.title}"`);
    } catch(err){ console.error('add error',err); }
  });

  search.addEventListener('input', (e) => fetchItems(e.target.value));


  function pushWhisper(text){
    const li = document.createElement('li');
    li.textContent = text;
    whispers.prepend(li);
   
    setTimeout(()=> {
      li.style.opacity = '0.3';
    }, 8000);
  }

  
  const ambient = [
    'A distant static like a radio gone wrong...',
    'An incoming anonymous message: "We saw you."',
    'Inventory anomaly — unknown signature registered.'
  ];
  setInterval(()=>{
    if (Math.random() < 0.25) {
      pushWhisper(ambient[Math.floor(Math.random()*ambient.length)]);
    }
  }, 12000);


  fetchItems();
});
