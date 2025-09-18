const ctx = document.querySelector('#myChart'); // <- mora da postoji!

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    datasets: [{
      label: '# Monthly Expenses ($)',
      data: [500, 600, 700, 800, 900, 1000],
      borderWidth: 1
    }]
  },
  options: {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
