document.getElementById('fileInput').addEventListener('change', function (e) {
  const fileName = e.target.files[0]?.name || '';
  document.getElementById('fileName').textContent = fileName;
});