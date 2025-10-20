/* index.js — simulates usage + downtime charts */
(() => {
  const cities = ["Delhi","Mumbai","Bengaluru","Chennai","Kolkata"];
  const baseUsage = {Delhi:1200, Mumbai:1000, Bengaluru:700, Chennai:650, Kolkata:500};

  const ctxU = document.getElementById('usageChart').getContext('2d');
  const usageChart = new Chart(ctxU, {
    type:'bar',
    data:{
      labels:cities,
      datasets:[{label:'Usage (MW)',data:cities.map(c=>baseUsage[c]),backgroundColor:'rgba(255,99,132,0.7)',borderRadius:6}]
    },
    options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:false}}}
  });

  const ctxD = document.getElementById('downtimeChart').getContext('2d');
  const downtimeChart = new Chart(ctxD, {
    type:'line',
    data:{
      labels:["Weekly (hrs)","Monthly (hrs)"],
      datasets:cities.map((c,i)=>({
        label:c,
        data:[Math.random()*10+20, Math.random()*60+100],
        fill:false,
        tension:0.3
      }))
    },
    options:{responsive:true,plugins:{legend:{position:'bottom'}}}
  });

  document.getElementById('btn-compare').addEventListener('click', ()=>{
    window.location.href = 'compare.html';
  });
})();
window.addEventListener("load", () => {
  document.body.classList.add("main-bg");
});
