/* Draws the Visitors section on the home page from the counter's /stats. */
(function () {
  var root = document.getElementById('visitors');
  if (!root) return;

  var status = root.querySelector('[data-visitors-status]');
  var regions = window.Intl && Intl.DisplayNames ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;

  function countryName(code) {
    if (code === 'XX') return 'Unknown';
    if (code === 'T1') return 'Tor network';
    try { return (regions && regions.of(code)) || code; } catch (e) { return code; }
  }

  function count(n, word) {
    return n.toLocaleString('en-US') + ' ' + (n === 1 ? word : word === 'country' ? 'countries' : word + 's');
  }

  function fill(list, rows) {
    list.textContent = '';
    rows.sort(function (a, b) { return b.visitors - a.visitors; });
    rows.slice(0, 8).forEach(function (row) {
      var item = document.createElement('li');
      var name = document.createElement('span');
      var number = document.createElement('span');
      name.textContent = row.name;
      number.textContent = row.visitors.toLocaleString('en-US');
      item.style.setProperty('--share', Math.round(100 * row.visitors / rows[0].visitors) + '%');
      item.append(name, number);
      list.append(item);
    });
  }

  function render(places) {
    var visitors = 0;
    var views = 0;
    var countries = {};
    var cities = [];
    var dots = root.querySelector('[data-visitors-dots]');
    dots.textContent = '';

    places.forEach(function (place) {
      visitors += place.visitors;
      views += place.views;
      var country = countryName(place.country);
      countries[country] = countries[country] || { name: country, visitors: 0 };
      countries[country].visitors += place.visitors;
      var label = place.city ? place.city + ', ' + country : country;
      if (place.city && place.visitors) cities.push({ name: label, visitors: place.visitors });
      if (place.lat === null || place.lon === null) return;

      var dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      var title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      dot.setAttribute('cx', (place.lon + 180) * 1000 / 360);
      dot.setAttribute('cy', (90 - place.lat) * 1000 / 360);
      dot.setAttribute('r', Math.min(5 + Math.sqrt(place.visitors) * 1.8, 20));
      title.textContent = label + ': ' + count(place.visitors, 'visitor') + ', ' + count(place.views, 'page view');
      dot.append(title);
      dots.append(dot);
    });

    var countryRows = Object.keys(countries).map(function (key) { return countries[key]; })
      .filter(function (row) { return row.visitors; });
    status.textContent = count(visitors, 'visitor') + ' · ' + count(views, 'page view') +
      ' · ' + count(countryRows.length, 'country');
    fill(root.querySelector('[data-visitors-countries]'), countryRows);
    fill(root.querySelector('[data-visitors-cities]'), cities);
    root.querySelector('.visitors__tables').hidden = !countryRows.length;
  }

  window.renderVisitors = render;

  fetch(root.dataset.api + '/stats')
    .then(function (response) {
      if (!response.ok) throw new Error(response.status);
      return response.json();
    })
    .then(function (data) { render(data.places); })
    .catch(function () { status.textContent = 'Visitor numbers are unavailable right now.'; });
})();
