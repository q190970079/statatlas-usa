// StatAtlas USA — page renderers. Each view returns an HTML string for one
// hash route; main.js puts it in #app and wires the search form. All figures
// come from window.STAT_DATA (data.js); charts from window.StatCharts.

(function () {
  'use strict';

  var D = window.STAT_DATA;
  var C = window.StatCharts;

  function esc(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtInt(n) { return n.toLocaleString('en-US'); }

  // GDP stored in $ million: $4,048,108M reads as $4.05T, $923,141M as $923.1B.
  function fmtGdp(millions) {
    if (millions >= 1000000) return '$' + (millions / 1000000).toFixed(2) + 'T';
    if (millions >= 1000) return '$' + (millions / 1000).toFixed(1) + 'B';
    return '$' + millions + 'M';
  }

  function fmtPop(pop) { return (pop / 1000000).toFixed(1) + 'M'; }

  function kpiCard(k) {
    return '<article class="kpi"><div class="label">' + esc(k.label) + '</div>' +
      '<div class="value">' + esc(k.value) + '</div>' +
      '<div class="sub">' + esc(k.sub) + '</div>' +
      '<div class="src">' + esc(k.src) + '</div></article>';
  }

  function kpiGrid(items) {
    return '<div class="kpis">' + items.map(kpiCard).join('') + '</div>';
  }

  function byGdp(a, b) { return b.gdp - a.gdp; }
  function byPop(a, b) { return b.pop - a.pop; }
  function byGdppc(a, b) { return b.gdppc - a.gdppc; }

  function topList(title, rows, src) {
    var items = rows.map(function (r) {
      return '<li><a href="#/state/' + r.code + '">' + esc(r.name) + '</a>' +
        '<span class="num">' + esc(r.display) + '</span></li>';
    }).join('');
    return '<section class="card"><h3>' + esc(title) + '</h3><ol class="ranklist">' +
      items + '</ol><p class="src">' + esc(src) + '</p></section>';
  }

  function top10GdpItems() {
    return D.states.slice().sort(byGdp).slice(0, 10).map(function (s) {
      return { label: s.name, value: s.gdp, display: fmtGdp(s.gdp) };
    });
  }

  // ---- Overview ---------------------------------------------------------
  function overview() {
    var topGdp = D.states.slice().sort(byGdp).slice(0, 5).map(function (s) {
      return { code: s.code, name: s.name, display: fmtGdp(s.gdp) };
    });
    var topPop = D.states.slice().sort(byPop).slice(0, 5).map(function (s) {
      return { code: s.code, name: s.name, display: fmtPop(s.pop) };
    });
    return '<h1>The United States in Numbers</h1>' +
      '<p class="lede">Population, economy and every state — the headline figures for America, ' +
      'drawn from the official statistics of the Census Bureau, the BEA, the BLS, ' +
      'the CDC and the Treasury. Reference year 2024 unless stated.</p>' +
      kpiGrid(D.headline) +
      '<section class="card"><h3>Real GDP growth, 2020–2024</h3>' +
      C.barChart(D.gdpGrowth, 'Real GDP growth, %') +
      '<p class="src">Source: Bureau of Economic Analysis, 2024. 2020 fell 2.2% in the pandemic year; 2021 rebounded 5.8%.</p></section>' +
      '<section class="card"><h3>Top 10 states by GDP</h3>' +
      C.hBars(top10GdpItems(), 'GDP 2024, $ billion') +
      '<p class="src">Source: Bureau of Economic Analysis, 2024. California alone produces $4.05 trillion — more than Texas and New York combined.</p></section>' +
      '<div class="cols">' +
      topList('Largest economies', topGdp, 'Source: BEA, GDP 2024.') +
      topList('Most populous states', topPop, 'Source: Census Bureau, estimate July 1, 2025.') +
      '</div>';
  }

  // ---- Population -------------------------------------------------------
  function population() {
    var cards = [
      { label: 'Population', value: '341.8M', sub: '341,784,857 people', src: 'Census Bureau, estimate July 1, 2025' },
      { label: 'Median age', value: '39.1 yrs', sub: 'of the population', src: 'Census Bureau, 2024' },
      { label: 'Under 18', value: '21.7%', sub: 'of the population', src: 'Census Bureau, 2024' },
      { label: 'Ages 18–64', value: '61.0%', sub: 'of the population', src: 'Census Bureau, 2024' },
      { label: 'Ages 65 and over', value: '17.3%', sub: 'of the population', src: 'Census Bureau, 2024' },
      { label: 'Households', value: '132.7M', sub: 'households', src: 'Census Bureau, ACS 2024' },
      { label: 'Life expectancy', value: '78.4 yrs', sub: 'at birth', src: 'CDC/NCHS, 2023' },
    ];
    var topPop = D.states.slice().sort(byPop).slice(0, 5).map(function (s) {
      return { code: s.code, name: s.name, display: fmtInt(s.pop) };
    });
    return '<h1>Population</h1>' +
      '<p class="lede">341.8 million people live in the United States (Census Bureau estimate, ' +
      'July 1, 2025). The median age is 39.1 years, and 17.3% of the population is 65 or older.</p>' +
      kpiGrid(cards) +
      '<section class="card"><h3>Population by age group</h3>' +
      C.shareBars(D.ageGroups, 'Share of population, %') +
      '<p class="src">Source: Census Bureau, 2024 population estimates. Shares add to 100%.</p></section>' +
      topList('Most populous states', topPop, 'Source: Census Bureau, estimate July 1, 2025.');
  }

  // ---- Economy ----------------------------------------------------------
  function economy() {
    var cards = [
      { label: 'GDP (nominal)', value: '$29.30T', sub: '$29,298 billion', src: 'BEA, 2024' },
      { label: 'GDP per capita', value: '$85,810', sub: 'per person, 2024', src: 'BEA, 2024' },
      { label: 'Real GDP growth', value: '2.8%', sub: 'annual, 2024', src: 'BEA, 2024' },
      { label: 'Unemployment rate', value: '4.0%', sub: 'annual average', src: 'BLS, 2024' },
      { label: 'CPI inflation', value: '2.9%', sub: 'annual average', src: 'BLS, 2024' },
      { label: 'Median household income', value: '$81,604', sub: 'per household', src: 'Census Bureau, ACS 2024' },
    ];
    var topGdp = D.states.slice().sort(byGdp).slice(0, 5).map(function (s) {
      return { code: s.code, name: s.name, display: fmtGdp(s.gdp) };
    });
    return '<h1>Economy</h1>' +
      '<p class="lede">The United States produced $29.30 trillion of goods and services in 2024 ' +
      '(BEA) — $85,810 per person. Real GDP grew 2.8% in 2024, unemployment averaged 4.0% ' +
      'and consumer prices rose 2.9% (BLS).</p>' +
      '<section class="card"><h3>Real GDP growth, 2020–2024</h3>' +
      C.barChart(D.gdpGrowth, 'Real GDP growth, %') +
      '<p class="src">Source: Bureau of Economic Analysis, 2024.</p></section>' +
      kpiGrid(cards) +
      '<section class="card"><h3>Unemployment vs inflation, 2020–2024</h3>' +
      C.lineChart(D.unemployment, D.cpi, 'Annual average, %', 'Unemployment', 'CPI inflation') +
      '<p class="src">Source: Bureau of Labor Statistics, 2024. Inflation peaked at 8.0% in 2022 while unemployment fell to 3.6%.</p></section>' +
      topList('Largest state economies', topGdp, 'Source: BEA, GDP 2024.');
  }

  // ---- States explorer --------------------------------------------------
  function statesHref(params) {
    var q = [];
    if (params.q) q.push('q=' + encodeURIComponent(params.q));
    if (params.sort) q.push('sort=' + params.sort);
    if (params.dir) q.push('dir=' + params.dir);
    return '#/states' + (q.length ? '?' + q.join('&') : '');
  }

  function states(params) {
    var q = (params.q || '').trim().toLowerCase();
    var sort = params.sort || 'gdp';
    var dir = params.dir || 'desc';
    var rows = D.states.slice();
    if (q) {
      rows = rows.filter(function (s) {
        return s.name.toLowerCase().indexOf(q) !== -1 || s.code.toLowerCase() === q;
      });
    }
    var keys = {
      name: function (a, b) { return a.name.localeCompare(b.name); },
      gdp: byGdp,
      pop: byPop,
      gdppc: byGdppc,
    };
    var cmp = keys[sort] || byGdp;
    rows.sort(cmp);
    if (dir === 'asc') rows.reverse();

    function sortLink(key, label) {
      var nextDir = (sort === key && dir === 'desc') ? 'asc' : 'desc';
      var arrow = sort === key ? (dir === 'desc' ? ' ▼' : ' ▲') : '';
      return '<a href="' + statesHref({ q: params.q || '', sort: key, dir: nextDir }) + '">' + label + arrow + '</a>';
    }

    var body = rows.map(function (s, i) {
      return '<tr><td>' + (i + 1) + '</td>' +
        '<td><a href="#/state/' + s.code + '">' + esc(s.name) + '</a></td>' +
        '<td>' + fmtGdp(s.gdp) + '</td>' +
        '<td>' + fmtPop(s.pop) + '</td>' +
        '<td>$' + fmtInt(s.gdppc) + '</td></tr>';
    }).join('');

    return '<h1>States explorer</h1>' +
      '<p class="lede">All 50 states plus the District of Columbia. GDP is 2024 (BEA), population ' +
      'is the Census Bureau estimate for July 1, 2025, GDP per capita is 2024 (BEA). ' +
      'Click a column heading to sort; click a state for its detail page.</p>' +
      '<form class="controls" id="state-search" action="#/states">' +
      '<label for="q">Search states</label>' +
      '<input type="search" id="q" name="q" value="' + esc(params.q || '') + '" placeholder="Type a state name, e.g. Texas" autocomplete="off">' +
      '<button class="btn" type="submit">Search</button></form>' +
      '<p class="count">' + rows.length + ' of 51 entries.</p>' +
      '<div class="tablescroll"><table class="data"><thead><tr>' +
      '<th>#</th><th>' + sortLink('name', 'State') + '</th>' +
      '<th>' + sortLink('gdp', 'GDP 2024') + '</th>' +
      '<th>' + sortLink('pop', 'Population 2025') + '</th>' +
      '<th>' + sortLink('gdppc', 'GDP per capita 2024') + '</th>' +
      '</tr></thead><tbody>' +
      (body || '<tr><td colspan="5" class="empty">No state matches that search.</td></tr>') +
      '</tbody><tfoot><tr><td></td><td>United States</td><td>' + fmtGdp(D.totals.gdp) +
      '</td><td>' + fmtPop(D.totals.pop) + '</td><td>$' + fmtInt(D.totals.gdppc) + '</td></tr></tfoot>' +
      '</table></div>' +
      '<p class="chart-note">Sources: GDP and GDP per capita — Bureau of Economic Analysis, 2024; ' +
      'population — Census Bureau, estimate July 1, 2025.</p>';
  }

  // ---- State detail -----------------------------------------------------
  function stateDetail(code) {
    var s = null;
    for (var i = 0; i < D.states.length; i++) {
      if (D.states[i].code === code) { s = D.states[i]; break; }
    }
    if (!s) {
      return '<h1>State not found</h1>' +
        '<p class="lede">There is no state with the code “' + esc(code) + '”. ' +
        'State codes are the two-letter postal abbreviations, e.g. CA for California.</p>' +
        '<p><a href="#/states">&larr; Back to the states explorer</a></p>';
    }
    var rankGdp = D.states.slice().sort(byGdp).findIndex(function (x) { return x.code === s.code; }) + 1;
    var rankPop = D.states.slice().sort(byPop).findIndex(function (x) { return x.code === s.code; }) + 1;
    var rankGdppc = D.states.slice().sort(byGdppc).findIndex(function (x) { return x.code === s.code; }) + 1;
    var share = (s.gdp / D.totals.gdp * 100);
    var cards = [
      { label: 'GDP 2024', value: fmtGdp(s.gdp), sub: '$' + fmtInt(s.gdp) + ' million', src: 'BEA, 2024' },
      { label: 'Population 2025', value: fmtPop(s.pop), sub: fmtInt(s.pop) + ' people', src: 'Census Bureau, estimate July 1, 2025' },
      { label: 'GDP per capita 2024', value: '$' + fmtInt(s.gdppc), sub: 'per person', src: 'BEA, 2024' },
      { label: 'Share of U.S. GDP', value: share.toFixed(1) + '%', sub: 'of $29.30 trillion', src: 'BEA, 2024' },
    ];
    return '<h1>' + esc(s.name) + ' (' + esc(s.code) + ')</h1>' +
      '<p class="lede">' + esc(s.name) + ' ranks #' + rankGdp + ' of 51 by GDP, #' + rankPop +
      ' by population and #' + rankGdppc + ' by GDP per capita.</p>' +
      kpiGrid(cards) +
      '<section class="card"><h3>Top 10 states by GDP</h3>' +
      C.hBars(top10GdpItems(), 'GDP 2024, $ billion') +
      '<p class="src">Source: Bureau of Economic Analysis, 2024. ' + esc(s.name) +
      ' is highlighted by its rank above; the chart shows the national top 10 for context.</p></section>' +
      '<p><a href="#/states">&larr; Back to the states explorer</a></p>';
  }

  // ---- Sources ----------------------------------------------------------
  function sources() {
    return '<h1>Sources &amp; Method</h1>' +
      '<p class="lede">Every figure on StatAtlas USA comes from an official U.S. statistical ' +
      'source, and every card and chart names its source and year. Reference year is 2024 unless stated.</p>' +
      '<ul class="srclist">' +
      '<li><strong>U.S. Census Bureau</strong> — population estimate, July 1, 2025 (341,784,857); median household income, per-capita income and poverty rate from the American Community Survey 2024; median age and age-group shares from the 2024 population estimates.</li>' +
      '<li><strong>Bureau of Economic Analysis (BEA)</strong> — GDP (nominal) 2024, $29,298 billion; GDP per capita 2024, $85,810; real GDP growth 2020–2024; state GDP 2024 and state GDP per capita 2024 for all 51 rows.</li>' +
      '<li><strong>Bureau of Labor Statistics (BLS)</strong> — unemployment rate and CPI inflation, annual averages 2020–2024.</li>' +
      '<li><strong>CDC / National Center for Health Statistics</strong> — life expectancy at birth, 78.4 years, 2023.</li>' +
      '<li><strong>U.S. Treasury</strong> — federal debt, $35.5 trillion at the end of fiscal year 2024.</li>' +
      '</ul>' +
      '<h2>Method notes</h2>' +
      '<ul class="srclist">' +
      '<li>Population is the Census Bureau estimate for July 1, 2025, so it is a year newer than most other figures; GDP per capita divides 2024 GDP by the 2024 population, as the BEA publishes it.</li>' +
      '<li>State GDP is nominal (current dollars), in $ million in the data file and shown rounded to trillions or billions in tables.</li>' +
      '<li>The District of Columbia is included as a 51st row because the BEA publishes GDP for it; its GDP per capita ($263,220) is the highest in the country, driven by a small resident population and a large commuter workforce.</li>' +
      '<li>Figures are rounded for display; underlying values are the published ones. Where two sources disagree slightly (for example population totals), the source named on the card is the one to trust for that figure.</li>' +
      '</ul>';
  }

  window.StatViews = {
    overview: overview,
    population: population,
    economy: economy,
    states: states,
    stateDetail: stateDetail,
    sources: sources,
  };
})();
