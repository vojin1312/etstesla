document.getElementById('contactForm').addEventListener('submit', function (e) {
      if (!this.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      } else {
        e.preventDefault();
        alert('Hvala Vam! Vaša poruka je uspešno poslata.');
        this.reset();
        this.classList.remove('was-validated');
        return;
      }
      this.classList.add('was-validated');
    });