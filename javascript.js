 // Simple JS for FAQ and form alert
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('alumniForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Thank you for registering with MUET Alumni Network!');
      form.reset();
    });
  }
});