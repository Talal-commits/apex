document.addEventListener('DOMContentLoaded', () => {
  // Sticky navbar effect
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(13, 13, 13, 0.95)';
      navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
      navbar.style.padding = '15px 5%';
    } else {
      navbar.style.background = 'transparent';
      navbar.style.borderBottom = 'none';
      navbar.style.padding = '20px 5%';
    }
  });
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});