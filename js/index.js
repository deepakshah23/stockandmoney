// Animate counters when section is at least 40% in view
  const counters = document.querySelectorAll('.counter');
  let started = false;
  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const increment = target / 100;
      function updateCount() {
        count += increment;
        if (count < target) {
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target % 1 === 0 ? target : target.toFixed(1);
        }
      }
      updateCount();
    });
  }

  function onScroll() {
    if (!started) {
      const section = document.querySelector('section');
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < windowHeight * 0.6) {
        animateCounters();
        started = true;
        window.removeEventListener('scroll', onScroll);
      }
    }
  }
  window.addEventListener('scroll', onScroll);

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