const fileInput = document.getElementById('file-input');
const library = document.getElementById('library');
const searchInput = document.getElementById('search');
const pdfViewer = document.getElementById('pdf-viewer');
const pdfFrame = document.getElementById('pdf-frame');
const closeViewer = document.getElementById('close-viewer');

let pdfFiles = [];

fileInput.addEventListener('change', (e) => {
  const files = Array.from(e.target.files).filter(f => f.type === 'application/pdf');
  pdfFiles.push(...files);
  renderLibrary(pdfFiles);
});

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  renderLibrary(pdfFiles.filter(file => file.name.toLowerCase().includes(query)));
});

function renderLibrary(files) {
  library.innerHTML = '';
  if(files.length === 0) {
    library.innerHTML = '<p>No PDFs found.</p>';
    return;
  }
  files.forEach(file => {
    const div = document.createElement('div');
    div.className = 'pdf-item';
    div.textContent = file.name;
    div.onclick = () => openPdf(file);
    library.appendChild(div);
  });
}

function openPdf(file) {
  const url = URL.createObjectURL(file);
  pdfFrame.src = url;
  pdfViewer.hidden = false;
}

closeViewer.onclick = () => {
  pdfViewer.hidden = true;
  pdfFrame.src = '';
};
