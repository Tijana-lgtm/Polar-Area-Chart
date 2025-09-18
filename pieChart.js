const ctx = document.querySelector('#myChart');

new Chart(ctx, {
  type: 'pie',
  data: {
    labels: ['Tech', 'Healthcare', 'Energy', 'Finance'],
    datasets: [{
        label: '# Sector Allocation',
        data: [40, 25, 15, 20],
      borderWidth: 1
    }]
  },
});
