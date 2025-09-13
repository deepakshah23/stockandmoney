// Sample stock data
        const stockData = [
            {
                name: "Reliance Industries",
                symbol: "RIL",
                price: 2456.75,
                change: 1.25,
                changeValue: 30.25,
                marketCap: "16,60,234",
                pe: 24.5,
                volume: "12.3L",
                sector: "energy",
                exchange: "nse"
            },
            {
                name: "Tata Consultancy Services",
                symbol: "TCS",
                price: 3789.50,
                change: 0.85,
                changeValue: 32.10,
                marketCap: "13,89,567",
                pe: 26.8,
                volume: "8.7L",
                sector: "it",
                exchange: "nse"
            },
            {
                name: "HDFC Bank",
                symbol: "HDFC",
                price: 1623.25,
                change: -0.45,
                changeValue: -7.35,
                marketCap: "12,34,890",
                pe: 18.2,
                volume: "15.6L",
                sector: "banking",
                exchange: "nse"
            },
            {
                name: "Infosys",
                symbol: "INFY",
                price: 1845.60,
                change: 2.15,
                changeValue: 38.90,
                marketCap: "7,89,234",
                pe: 23.1,
                volume: "9.8L",
                sector: "it",
                exchange: "nse"
            },
            {
                name: "ICICI Bank",
                symbol: "ICICI",
                price: 1089.40,
                change: 1.75,
                changeValue: 18.75,
                marketCap: "7,65,432",
                pe: 19.8,
                volume: "11.2L",
                sector: "banking",
                exchange: "nse"
            }
        ];

        // Filter presets
        const presets = {
            dividend: {
                name: "High Dividend",
                filters: {
                    divMin: 4,
                    divMax: null
                }
            },
            growth: {
                name: "Growth Stocks",
                filters: {
                    roeMin: 15,
                    peMax: 30
                }
            },
            value: {
                name: "Value Picks",
                filters: {
                    peMax: 20,
                    deMax: 0.5
                }
            },
            momentum: {
                name: "Momentum",
                filters: {
                    priceMin: null,
                    peMax: 25
                }
            },
            quality: {
                name: "Quality Stocks",
                filters: {
                    roeMin: 20,
                    deMax: 0.3
                }
            },
            smallcap: {
                name: "Small Cap",
                filters: {
                    mcapMin: 500,
                    mcapMax: 5000
                }
            }
        };

        // DOM elements
        const advancedToggle = document.getElementById('advanced-toggle');
        const advancedFilters = document.getElementById('advanced-filters');
        const applyFiltersBtn = document.getElementById('apply-filters');
        const clearFiltersBtn = document.getElementById('clear-filters');
        const stockResults = document.getElementById('stock-results');
        const resultsCount = document.getElementById('results-count');
        const sortBy = document.getElementById('sort-by');
        const exportBtn = document.getElementById('export-btn');

        // Toggle advanced filters
        advancedToggle.addEventListener('click', function() {
            if (advancedFilters.classList.contains('hidden')) {
                advancedFilters.classList.remove('hidden');
                this.textContent = 'Hide Advanced Filters';
            } else {
                advancedFilters.classList.add('hidden');
                this.textContent = 'Show Advanced Filters';
            }
        });

        // Preset screeners
        document.querySelectorAll('.screener-preset').forEach(button => {
            button.addEventListener('click', function() {
                const preset = presets[this.dataset.preset];
                if (preset) {
                    applyPreset(preset);
                    this.style.borderColor = '#2563eb';
                }
            });
        });

        function applyPreset(preset) {
            // Clear existing filters
            clearAllFilters();
            
            // Apply preset filters
            Object.keys(preset.filters).forEach(key => {
                const element = document.getElementById(key.replace(/([A-Z])/g, '-$1').toLowerCase());
                if (element && preset.filters[key] !== null) {
                    element.value = preset.filters[key];
                }
            });
            
            // Apply filters and update results
            applyFilters();
        }

        function clearAllFilters() {
            // Clear all input fields
            document.querySelectorAll('#mcap-min, #mcap-max, #pe-min, #pe-max, #price-min, #price-max, #roe-min, #roe-max, #de-min, #de-max, #div-min, #div-max').forEach(input => {
                input.value = '';
            });
            
            // Reset dropdowns
            document.getElementById('sector-filter').value = '';
            
            // Reset checkboxes
            document.getElementById('nse-check').checked = true;
            document.getElementById('bse-check').checked = true;
            
            // Reset preset buttons
            document.querySelectorAll('.screener-preset').forEach(button => {
                button.style.borderColor = '#e5e7eb';
            });
        }

        function applyFilters() {
            // Get filter values
            const filters = {
                mcapMin: parseFloat(document.getElementById('mcap-min').value) || null,
                mcapMax: parseFloat(document.getElementById('mcap-max').value) || null,
                peMin: parseFloat(document.getElementById('pe-min').value) || null,
                peMax: parseFloat(document.getElementById('pe-max').value) || null,
                priceMin: parseFloat(document.getElementById('price-min').value) || null,
                priceMax: parseFloat(document.getElementById('price-max').value) || null,
                sector: document.getElementById('sector-filter').value,
                nse: document.getElementById('nse-check').checked,
                bse: document.getElementById('bse-check').checked
            };

            // Filter stocks
            let filteredStocks = stockData.filter(stock => {
                // Market Cap filter
                if (filters.mcapMin && parseFloat(stock.marketCap.replace(/,/g, '')) < filters.mcapMin * 10000) return false;
                if (filters.mcapMax && parseFloat(stock.marketCap.replace(/,/g, '')) > filters.mcapMax * 10000) return false;
                
                // P/E filter
                if (filters.peMin && stock.pe < filters.peMin) return false;
                if (filters.peMax && stock.pe > filters.peMax) return false;
                
                // Price filter
                if (filters.priceMin && stock.price < filters.priceMin) return false;
                if (filters.priceMax && stock.price > filters.priceMax) return false;
                
                // Sector filter
                if (filters.sector && stock.sector !== filters.sector) return false;
                
                // Exchange filter
                if (!filters.nse && stock.exchange === 'nse') return false;
                if (!filters.bse && stock.exchange === 'bse') return false;
                
                return true;
            });

            // Update results
            updateResults(filteredStocks);
        }

        function updateResults(stocks) {
            resultsCount.textContent = stocks.length.toLocaleString();
            
            stockResults.innerHTML = stocks.map(stock => `
                <tr class="stock-row hover:bg-gray-50">
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 h-10 w-10">
                                <div class="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">
                                    ${stock.symbol}
                                </div>
                            </div>
                            <div class="ml-4">
                                <div class="text-sm font-medium text-gray-900">${stock.name}</div>
                                <div class="text-sm text-gray-500">${stock.exchange.toUpperCase()}</div>
                            </div>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹${stock.price.toFixed(2)}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span class="text-sm font-medium ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}">
                            ${stock.change >= 0 ? '+' : ''}${stock.change}%
                        </span>
                        <div class="text-xs text-gray-500">${stock.changeValue >= 0 ? '+' : ''}${stock.changeValue}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹${stock.marketCap} Cr</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${stock.pe}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${stock.volume}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button class="text-blue-600 hover:text-blue-900 mr-3">View</button>
                        <button class="text-green-600 hover:text-green-900">Add to Watchlist</button>
                    </td>
                </tr>
            `).join('');
        }

        // Event listeners
        applyFiltersBtn.addEventListener('click', applyFilters);
        clearFiltersBtn.addEventListener('click', () => {
            clearAllFilters();
            updateResults(stockData);
        });

        // Sort functionality
        sortBy.addEventListener('change', function() {
            // Implement sorting logic here
            console.log('Sorting by:', this.value);
        });

        // Export functionality
        exportBtn.addEventListener('click', function() {
            // Implement CSV export logic here
            console.log('Exporting to CSV...');
        });

        // Initialize with all stocks
        updateResults(stockData);

        // Load navbar and footer (placeholder for actual implementation)
        // document.getElementById('navbar-placeholder').innerHTML = '<!-- Navbar content -->';
        // document.getElementById('footer-placeholder').innerHTML = '<!-- Footer content -->';
   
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

        // Simulate real-time data updates (unchanged)
        function updateMarketData() {
            const indices = [
                { id: 'nifty', basePrice: 22147.10 },
                { id: 'sensex', basePrice: 72943.68 },
                { id: 'banknifty', basePrice: 51234.75 }
            ];

            indices.forEach(index => {
                const variation = (Math.random() - 0.5) * 100; // Random variation
                const newPrice = index.basePrice + variation;
                const change = variation;
                const changePercent = (variation / index.basePrice * 100).toFixed(2);

                // Update prices if elements exist
                const priceElement = document.getElementById(index.id + '-price');
                const changeElement = document.getElementById(index.id + '-change');
                if (priceElement && changeElement) {
                    priceElement.textContent = newPrice.toFixed(2);
                    changeElement.textContent = `${change > 0 ? '+' : ''}${change.toFixed(2)} (${changePercent}%)`;
                    changeElement.className = change > 0 ? 'text-sm text-success-green' : 'text-sm text-alert-red';
                }
            });
        }

        setInterval(updateMarketData, 30000);

        // Smooth anchor scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });