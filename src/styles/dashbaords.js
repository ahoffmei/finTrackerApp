// Example bar chart
const revenueTrace = {
  x: ['Jan', 'Feb', 'Mar', 'Apr'],
  y: [5000, 7000, 6000, 8000],
  type: 'bar',
  marker: { color: '#1e2a38' }
};

const revenueLayout = {
  title: 'Monthly Revenue',
  margin: { t: 40, l: 40, r: 20, b: 40 }
};

Plotly.newPlot('plot1', [revenueTrace], revenueLayout);

// Example pie chart
const portfolioTrace = {
  labels: ['Stocks', 'Bonds', 'Real Estate', 'Crypto'],
  values: [40, 25, 20, 15],
  type: 'pie'
};

const portfolioLayout = {
  title: 'Portfolio Allocation'
};

Plotly.newPlot('plot2', [portfolioTrace], portfolioLayout);
