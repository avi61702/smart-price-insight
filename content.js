(function () {
  function calc(city, area) {
    const m = { london:2.2, manchester:1.6, birmingham:1.4 };
    return Math.round(area * 2.5 * (m[city.toLowerCase()] || 1.3));
  }

  if (document.getElementById("rentr-price-panel")) return;

  const p = document.createElement("div");
  p.id = "rentr-price-panel";
  p.innerHTML = `
    <b>Rentr Price Insight</b>
    <input id="c" placeholder="City">
    <input id="a" type="number" placeholder="Area">
    <input id="r" type="number" placeholder="Rent">
    <button id="b">Analyze</button>
    <div id="o"></div>
  `;
  document.body.appendChild(p);

  document.getElementById("b").onclick = () => {
    const city = c.value, area = +a.value, rent = +r.value;
    const fair = calc(city, area);
    o.innerHTML = `Fair: £${fair} (${rent>fair?'Over':'Under'})`;
  };
})();