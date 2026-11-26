// StatAtlas USA — hash router and wiring. Routes (all plain links, no network):
//   #/                 Overview
//   #/population       Population
//   #/economy          Economy
//   #/states[?q&sort&dir]  States explorer (search + sort live in the hash,
//                          so links and the back button keep them)
//   #/state/XX         State detail (XX = two-letter code, e.g. CA)
//   #/sources          Methodology & sources
// Anything else shows the state-not-found page for #/state/*, or the overview.

(function () {
  'use strict';

  var app = document.getElementById('app');
  var nav = document.getElementById('nav');

  function parseHash() {
    var raw = window.location.hash || '#/';
    var hash = raw.slice(1); // drop '#'
    var parts = hash.split('?');
    var path = parts[0];
    var query = {};
    if (parts[1]) {
      parts[1].split('&').forEach(function (pair) {
        var kv = pair.split('=');
        if (kv[0]) query[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
      });
    }
    var segments = path.split('/').filter(function (s) { return s !== ''; });
    return { segments: segments, query: query };
  }

  function render() {
    var route = parseHash();
    var seg = route.segments;
    var html;
    var active = '';

    if (seg.length === 0) {
      html = window.StatViews.overview();
      active = '';
    } else if (seg[0] === 'population') {
      html = window.StatViews.population();
      active = 'population';
    } else if (seg[0] === 'economy') {
      html = window.StatViews.economy();
      active = 'economy';
    } else if (seg[0] === 'states') {
      html = window.StatViews.states(route.query);
      active = 'states';
    } else if (seg[0] === 'state' && seg[1]) {
      html = window.StatViews.stateDetail(seg[1].toUpperCase());
      active = 'states';
    } else if (seg[0] === 'sources') {
      html = window.StatViews.sources();
      active = 'sources';
    } else {
      html = window.StatViews.overview();
      active = '';
    }

    app.innerHTML = html;
    document.title = 'StatAtlas USA — The United States in Numbers';
    var links = nav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('active', links[i].getAttribute('data-route') === active);
    }
    wireSearch();
    window.scrollTo(0, 0);
  }

  // The states search is a plain form; intercept the submit so the query goes
  // into the hash (a plain GET submit would put ?q= before the hash and lose it).
  function wireSearch() {
    var form = document.getElementById('state-search');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = document.getElementById('q');
      var q = input ? input.value.trim() : '';
      var next = '#/states?sort=gdp&dir=desc' + (q ? '&q=' + encodeURIComponent(q) : '');
      if (window.location.hash === next) {
        render();
      } else {
        window.location.hash = next;
      }
    });
  }

  window.addEventListener('hashchange', render);
  render();
})();
