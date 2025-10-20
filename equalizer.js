/* equalizer.js */
(() => {
  function getParam(name){
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
  }
  const cities = ["Delhi","Mumbai","Bengaluru","Chennai","Kolkata"];
  const CITY_PARTS = {
    "Delhi":["South Extension","Connaught Place","Rohini","Dwarka","Janakpuri","Karol Bagh","Lajpat Nagar","Saket"],
    "Mumbai":["Central","East","West","North","South","Suburban"],
    "Bengaluru":["Central","East","South","West","North","IT Corridor"],
    "Chennai":["North Chennai","South Chennai","West Chennai","Central Chennai","East Chennai"],
    "Kolkata":["Central Kolkata","North Kolkata","South Kolkata","East Kolkata","West Kolkata"]
  };

  const selCity = getParam('city') || sessionStorage.getItem('lastCity') || cities[0];
  document.getElementById('cityTitle').innerText = `Equalizer — ${selCity}`;
  document.getElementById('citySubtitle').innerText = `Analysis & suggestions for ${selCity}`;

  const selectEl = document.getElementById('citySelect');
  cities.forEach(c=>{
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    selectEl.appendChild(opt);
  });
  selectEl.value = selCity;
  selectEl.addEventListener('change', ()=>{
    window.location.href = `equalizer.html?city=${encodeURIComponent(selectEl.value)}`;
  });

  let data = null;
  try {
    data = JSON.parse(sessionStorage.getItem('lastData'));
  } catch(e) { data = null; }
  if(!data || !data.parts) {
    data = {};
    data.parts = CITY_PARTS[selCity];
    data.usage = data.parts.map(_=> +(80 + Math.random()*120).toFixed(1));
    data.cuts  = data.parts.map(_=> +(Math.random()*120).toFixed(1));
  }
  const parts = data.parts.slice(0,12);
  const usage = data.usage.slice(0,12).map(Number);
  const cuts  = data.cuts.slice(0,12).map(Number);

  const indicesDesc = parts.map((_,i)=>i).sort((a,b)=>cuts[b]-cuts[a]);
  const indicesAsc  = parts.map((_,i)=>i).sort((a,b)=>cuts[a]-cuts[b]);

  const nPairs = Math.min(10, parts.length);
  const pairs  = [];
  for(let i=0;i<nPairs;i++){
    const hiIdx = indicesDesc[i];
    const loIdx = indicesAsc[i];
    pairs.push({
      high_area: parts[hiIdx],   high_cut: cuts[hiIdx],   high_usage: usage[hiIdx],
      low_area:  parts[loIdx],    low_cut: cuts[loIdx],    low_usage: usage[loIdx],
      perc_cut_transfer: +(Math.random()*10+5).toFixed(1),
      duration: +(Math.random()*60+10).toFixed(1),
      perc_prod_increase: +(Math.random()*5+1).toFixed(1)
    });
  }

  const tbody = document.querySelector('#pairsTable tbody');
  tbody.innerHTML = '';
  pairs.forEach((p,i)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${i+1}</td>
      <td>${p.high_area}</td><td>${p.high_cut}</td><td>${p.high_usage}</td>
      <td>${p.low_area}</td><td>${p.low_cut}</td><td>${p.low_usage}</td>
      <td>${p.perc_cut_transfer}%</td><td>${p.duration} mins</td><td>${p.perc_prod_increase}%</td>`;
    tbody.appendChild(tr);
  });

  const extra = parts.map((_,i)=> +( (cuts[i]/60) * usage[i] * 0.6 ).toFixed(1) );

  const ctxE = document.getElementById('extraChart').getContext('2d');
  const extraChart = new Chart(ctxE,{
    type:'bar',
    data:{labels:parts,datasets:[{label:'Extra needed (kW)',data:extra,borderRadius:6,backgroundColor:'rgba(255,159,64,0.7)'}]},
    options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}
  });

  const suggestionsBox = document.getElementById('suggestionsList');
  suggestionsBox.innerHTML = '';
  const methods = [
    "Install rooftop solar arrays",
    "Deploy community battery storage",
    "Demand response scheduling",
    "Energy-efficient LED lighting upgrade",
    "Smart metering & analytics",
    "Local microgrid with renewables"
  ];
  const preventive = [
    "Fix distribution losses & meter tampering",
    "Public awareness on load shifting",
    "Scheduled maintenance during off-peak"
  ];
  parts.forEach((p,i)=>{
    const areaDiv = document.createElement('div');
    areaDiv.className='area';
    const m  = methods[Math.floor(Math.random()*methods.length)];
    const m2 = methods[Math.floor(Math.random()*methods.length)];
    const pr = preventive[Math.floor(Math.random()*preventive.length)];
    const pr2= preventive[Math.floor(Math.random()*preventive.length)];
    areaDiv.innerHTML = `<strong>${p}</strong>
      <div class="small">Extra needed: ${extra[i]} kW</div>
      <div style="margin-top:8px"><em style="color:var(--suggestion-green)">Suggested:</em><ul><li class="suggestion">${m}</li><li class="suggestion">${m2}</li></ul></div>
      <div style="margin-top:6px"><em style="color:var(--prevention-red)">Preventive:</em><ul><li class="prevention">${pr}</li><li class="prevention">${pr2}</li></ul></div>`;
    suggestionsBox.appendChild(areaDiv);
  });

})();
