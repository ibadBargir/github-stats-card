window.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('topLangChart').getContext('2d');
  
    const data = {
      labels: ['Java', 'Spring Boot', 'HTML', 'CSS', 'JavaScript', 'Thymeleaf'],
      datasets: [{
        label: 'Tech Stack',
        data: [30, 20, 15, 15, 15, 5],
        backgroundColor: [
          '#f85149', // Java
          '#58a6ff', // Spring Boot
          '#f9c74f', // HTML
          '#90be6d', // CSS
          '#43aa8b', // JS
          '#7c3aed'  // Thymeleaf
        ],
        borderColor: '#161b22',
        borderWidth: 2
      }]
    };
  
    new Chart(ctx, {
      type: 'doughnut',
      data: data,
      options: {
        responsive: true,
        plugins: {
          legend: { 
            position: 'bottom', 
            labels: { color: '#fff', font: { size: 14 } } 
          }
        }
      }
    });
  });
  