 // Load navbar and footer
        fetch('navbar.html')
            .then(response => response.text())
            .then(data => {
                document.getElementById('navbar-placeholder').innerHTML = data;
            })
            .catch(error => console.log('Navbar loading failed'));

        fetch('footer.html')
            .then(response => response.text())
            .then(data => {
                document.getElementById('footer-placeholder').innerHTML = data;
            })
            .catch(error => console.log('Footer loading failed'));

        // Tab switching functionality
        document.querySelectorAll('.analysis-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Update tab styles
                document.querySelectorAll('.analysis-tab').forEach(t => {
                    t.classList.remove('tab-active');
                    t.classList.add('text-gray-600', 'hover:text-blue-600');
                });
                this.classList.add('tab-active');
                this.classList.remove('text-gray-600', 'hover:text-blue-600');
                
                // Show/hide tab content
                document.querySelectorAll('[id$="-tab"]').forEach(content => {
                    content.classList.add('hidden');
                });
                document.getElementById(tabId + '-tab').classList.remove('hidden');
                document.getElementById(tabId + '-tab').classList.add('fade-in');
            });
        });

        // Create price chart
        function createPriceChart() {
            const ctx = document.getElementById('price-chart');
            if (!ctx) return;

            const data = Array.from({length: 30}, (_, i) => ({
                x: i,
                y: 2800 + Math.random() * 100 + Math.sin(i * 0.2) * 50
            }));

            new Chart(ctx, {
                type: 'line',
                data: {
                    datasets: [{
                        label: 'Price',
                        data: data,
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        x: { display: false },
                        y: {
                            beginAtZero: false,
                            ticks: {
                                callback: function(value) {
                                    return '₹' + value.toFixed(0);
                                }
                            }
                        }
                    },
                    elements: {
                        point: { radius: 0 }
                    }
                }
            });
        }

        // Create fundamental chart
        function createFundamentalChart() {
            const ctx = document.getElementById('fundamental-chart');
            if (!ctx) return;

            const years = ['2020', '2021', '2022', '2023', '2024'];
            const revenue = [150000, 165000, 178000, 192000, 205000];
            const profit = [35000, 42000, 38000, 45000, 52000];

            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: years,
                    datasets: [{
                        label: 'Revenue (₹ Cr)',
                        data: revenue,
                        backgroundColor: 'rgba(59, 130, 246, 0.8)',
                        borderRadius: 4
                    }, {
                        label: 'Profit (₹ Cr)',
                        data: profit,
                        backgroundColor: 'rgba(16, 185, 129, 0.8)',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return '₹' + (value / 1000) + 'K Cr';
                                }
                            }
                        }
                    }
                }
            });
        }

        // Chart period buttons
        document.querySelectorAll('.chart-period').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.chart-period').forEach(b => {
                    b.classList.remove('active', 'bg-blue-500', 'text-white');
                    b.classList.add('bg-gray-200', 'text-gray-700');
                });
                this.classList.add('active', 'bg-blue-500', 'text-white');
                this.classList.remove('bg-gray-200', 'text-gray-700');
                
                // Here you would typically update the chart with new data
                console.log('Loading', this.dataset.period, 'data');
            });
        });

        // Analyze button
        document.getElementById('analyze-btn').addEventListener('click', function() {
            const symbol = document.getElementById('stock-search').value.trim();
            if (symbol) {
                // Simulate analysis
                console.log('Analyzing', symbol);
                // You would typically make an API call here
            }
        });

        // Initialize charts after page loads
        setTimeout(() => {
            createPriceChart();
            createFundamentalChart();
        }, 500);