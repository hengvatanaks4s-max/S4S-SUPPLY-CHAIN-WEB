(() => {
  const grid = document.getElementById('hub-gallery');
  const status = document.getElementById('hub-gallery-status');
  const category = document.getElementById('hub-category');
  const sort = document.getElementById('hub-sort');
  const dialog = document.getElementById('hub-photo-dialog');
  const dialogImage = document.getElementById('hub-photo-full');
  const dialogCaption = document.getElementById('hub-photo-caption');
  let photos = [];

  function render() {
    const selected = category.value;
    const visible = photos.filter((photo) => selected === 'all' || photo.category === selected)
      .sort((a, b) => sort.value === 'oldest' ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt));
    grid.replaceChildren();
    status.textContent = visible.length ? '' : (photos.length ? 'No photos in this category yet.' : 'No photos yet. Check back soon for our latest activities and events.');
    status.hidden = visible.length > 0;

    for (const photo of visible) {
      const article = document.createElement('article');
      article.className = 'hub-photo-card';
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `View photo: ${photo.caption || photo.category}`);
      const image = document.createElement('img');
      image.src = photo.url;
      image.alt = photo.caption || `${photo.category} at S4S Group`;
      image.loading = 'lazy';
      button.append(image);
      button.addEventListener('click', () => {
        dialogImage.src = photo.url;
        dialogImage.alt = image.alt;
        dialogCaption.textContent = photo.caption || photo.category;
        dialog.showModal();
      });
      const body = document.createElement('div');
      body.className = 'hub-photo-card-body';
      const tag = document.createElement('span');
      tag.className = 'hub-photo-card-category';
      tag.textContent = photo.category;
      const title = document.createElement('h3');
      title.textContent = photo.caption || 'S4S Group moment';
      const date = document.createElement('time');
      date.dateTime = photo.createdAt;
      date.textContent = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(photo.createdAt));
      body.append(tag, title, date);
      article.append(button, body);
      grid.append(article);
    }
  }

  category.addEventListener('change', render);
  sort.addEventListener('change', render);
  document.getElementById('hub-photo-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  fetch('/api/photos').then((response) => {
    if (response.status === 404) return { photos: [] };
    if (!response.ok) throw new Error('Gallery unavailable');
    return response.json();
  }).then((data) => {
    photos = Array.isArray(data.photos) ? data.photos : [];
    render();
  }).catch(() => {
    status.textContent = 'Photos could not be loaded right now. Please try again later.';
  });
})();
