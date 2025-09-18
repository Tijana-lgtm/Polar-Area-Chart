const ctx = document.querySelector('#myChart');

new Chart(ctx, {
  type: 'polarArea',
  data: {
    labels: ['Stocks', 'Bonds', 'ETFs', 'Crypto'],
    datasets: [{
        label: '# Investment Distribution',
        data: [5000, 2000, 3000, 1000],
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
