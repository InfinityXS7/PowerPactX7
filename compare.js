/* compare.js */
(() => {
  const CITY_PARTS = {
    "Delhi":["South Extension","Connaught Place","Rohini","Dwarka","Janakpuri","Karol Bagh","Lajpat Nagar","Saket"],
    "Mumbai":["Central","East","West","North","South","Suburban"],
    "Bengaluru":["Central","East","South","West","North","IT Corridor"],
    "Chennai":["North Chennai","South Chennai","West Chennai","Central Chennai","East Chennai"],
    "Kolkata":["Central Kolkata","North Kolkata","South Kolkata","East Kolkata","West Kolkata"]
  };
  const citySelect = document.getElementById('citySelect');
  const cities = Object.keys(CITY_PARTS);
  cities.forEach(c=>{
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    citySelect.appendChild(opt);
  });

  const ctxP = document.getElementById('partsChart').getContext('2d');
  const partsChart = new Chart(ctxP, {
    type:'bar',
    data:{labels:[],datasets:[{label:'Usage (kW)',data:[],borderRadius:6}]},
    options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}
  });

  const ctxC = document.getElementById('cutsChart').getContext('2d');
  const cutsChart = new Chart(ctxC, {
    type:'bar',
    data:{labels:[],datasets:[{label:'Cut minutes/day',data:[],borderRadius:6,backgroundColor:'rgba(54,162,235,0.7)'}]},
    options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}
  });

  function simulate(city){
    const parts = CITY_PARTS[city];
    const usage = parts.map(_=> +(80 + Math.random()*120).toFixed(1));
    const cuts  = parts.map(_=> +(Math.random()*120).toFixed(1));
    return {parts, usage, cuts};
  }

  function render(city){
    const data = simulate(city);
    partsChart.data.labels = data.parts;
    partsChart.data.datasets[0].data = data.usage;
    partsChart.update();

    cutsChart.data.labels = data.parts;
    cutsChart.data.datasets[0].data = data.cuts;
    cutsChart.update();

    sessionStorage.setItem('lastCity', city);
    sessionStorage.setItem('lastData', JSON.stringify(data));
  }

  citySelect.addEventListener('change', ()=> render(citySelect.value));
  render(cities[0]);

  document.getElementById('btn-go-eq').addEventListener('click', ()=>{
    const city = citySelect.value || cities[0];
    window.location.href = `equalizer.html?city=${encodeURIComponent(city)}`;
  });
})();
