// Load navbar and footer
    fetch('navbar.html').then(r=>r.text()).then(
      d=>{document.getElementById('navbar-placeholder').innerHTML=d;}
    ).catch(()=>{});
    fetch('footer.html').then(r=>r.text()).then(
      d=>{document.getElementById('footer-placeholder').innerHTML=d;}
    ).catch(()=>{});

    // Update time
    function updateTime() {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-IN', { hour12:false, timeZone:'Asia/Kolkata'});
      const element = document.getElementById('update-time');
      if(element) element.textContent = timeString;
    }
    updateTime(); setInterval(updateTime, 1000);

    // Mini charts
    function createMiniChart(canvasId, data, color) {
      const canvas=document.getElementById(canvasId); if(!canvas) return;
      const ctx=canvas.getContext('2d');
      new Chart(ctx, {
        type:'line',
        data:{
          labels:Array.from({length:data.length},(_,i)=>i),
          datasets:[{
            data, borderColor:color, backgroundColor:color+'20', borderWidth:2,
            fill:true, tension:.4, pointRadius:0
          }]
        },
        options:{
          responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
          scales:{x:{display:false}, y:{display:false}}, elements:{point:{radius:0}}
        }
      });
    }
    const generateData=()=>Array.from({length:20},()=>Math.random()*100+50);
    setTimeout(()=>{
      createMiniChart('nifty-chart', generateData(), '#10b981');
      createMiniChart('sensex-chart', generateData(), '#10b981');
      createMiniChart('banknifty-chart', generateData(), '#ef4444');
    },500);

    // Simulated live updates
    function simulateMarketUpdates() {
      const indices = [
        {priceId:'nifty-price',changeId:'nifty-change',percentId:'nifty-percent', basePrice:22147.10},
        {priceId:'sensex-price',changeId:'sensex-change',percentId:'sensex-percent', basePrice:72943.68},
        {priceId:'banknifty-price',changeId:'banknifty-change',percentId:'banknifty-percent', basePrice:51234.75}
      ];
      indices.forEach(index=>{
        const variation=(Math.random()-.5)*50, newPrice=index.basePrice+variation, change=variation,
        changePercent=(variation/index.basePrice*100).toFixed(2),
        priceEl=document.getElementById(index.priceId), changeEl=document.getElementById(index.changeId), percentEl=document.getElementById(index.percentId);
        if(priceEl&&changeEl&&percentEl){
          priceEl.textContent=newPrice.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
          changeEl.textContent=`${change>0?'+':''}${change.toFixed(2)}`;
          percentEl.textContent=`${changePercent}%`;
          const colorClass=change>0?'text-green-600':'text-red-600';
          changeEl.className=colorClass+' font-semibold mr-1';
          percentEl.className='text-sm font-medium '+colorClass;
        }
      });
    }
    setInterval(simulateMarketUpdates,30000);