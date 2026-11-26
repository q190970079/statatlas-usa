// StatAtlas USA — hand-rolled SVG charts. No libraries, no network: every
// chart is built from the numbers in data.js and returned as an SVG string.
// All charts carry axis labels, values on the marks, and a source line is
// added by the calling view, not here.

(function () {
  'use strict';

  var TEAL = '#0e7c7b';
  var AMBER = '#d98e04';
  var NAVY = '#0f2a43';
  var RED = '#b3402e';
  var GRID = '#e3ddd0';

  function esc(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fmtPct(value) {
    return (value > 0 ? '' : '') + value.toFixed(1) + '%';
  }

  // Vertical bar chart for one series, e.g. real GDP growth 2020-2024.
  // Negative values draw a red bar below the zero line, with the label inside it.
  function barChart(points, title) {
    var W = 760, H = 320, left = 46, right = 16, top = 34, bottom = 34;
    var max = Math.max.apply(null, points.map(function (p) { return p.value; }));
    var min = Math.min.apply(null, points.map(function (p) { return p.value; }));
    max = Math.ceil(max + 1);
    min = Math.floor(min - 1);
    var plotH = H - top - bottom;
    var plotW = W - left - right;
    function y(value) { return top + ((max - value) / (max - min)) * plotH; }
    var zeroY = y(0);
    var slot = plotW / points.length;
    var barW = Math.min(64, slot * 0.55);
    var out = [];
    out.push('<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(title) + '">');
    out.push('<text x="' + left + '" y="20" font-size="15" font-weight="700" fill="' + NAVY + '">' + esc(title) + '</text>');
    // gridlines at 0 and the top of the scale
    out.push('<line x1="' + left + '" y1="' + y(max) + '" x2="' + (W - right) + '" y2="' + y(max) + '" stroke="' + GRID + '" stroke-width="1"/>');
    out.push('<text x="' + (left - 6) + '" y="' + (y(max) + 4) + '" font-size="12" fill="#5b6b7a" text-anchor="end">' + max + '%</text>');
    out.push('<line x1="' + left + '" y1="' + zeroY + '" x2="' + (W - right) + '" y2="' + zeroY + '" stroke="' + NAVY + '" stroke-width="1.5"/>');
    out.push('<text x="' + (left - 6) + '" y="' + (zeroY + 4) + '" font-size="12" fill="#5b6b7a" text-anchor="end">0%</text>');
    points.forEach(function (p, i) {
      var cx = left + slot * i + slot / 2;
      var x = cx - barW / 2;
      var topY = y(Math.max(p.value, 0));
      var botY = y(Math.min(p.value, 0));
      var color = p.value < 0 ? RED : TEAL;
      out.push('<rect x="' + x.toFixed(1) + '" y="' + topY.toFixed(1) + '" width="' + barW + '" height="' + Math.max(2, botY - topY).toFixed(1) + '" rx="4" fill="' + color + '"/>');
      if (p.value >= 0) {
        out.push('<text x="' + cx.toFixed(1) + '" y="' + (topY - 8).toFixed(1) + '" font-size="15" font-weight="700" fill="' + NAVY + '" text-anchor="middle">' + fmtPct(p.value) + '</text>');
      } else {
        out.push('<text x="' + cx.toFixed(1) + '" y="' + (topY + 20).toFixed(1) + '" font-size="15" font-weight="700" fill="#ffffff" text-anchor="middle">' + fmtPct(p.value) + '</text>');
      }
      out.push('<text x="' + cx.toFixed(1) + '" y="' + (H - 10) + '" font-size="13" fill="#5b6b7a" text-anchor="middle">' + p.year + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  // Two-line chart, e.g. unemployment vs CPI, sharing one 0-9% scale.
  function lineChart(seriesA, seriesB, title, labelA, labelB) {
    var W = 760, H = 320, left = 46, right = 16, top = 44, bottom = 34;
    var max = 9, min = 0;
    var plotH = H - top - bottom;
    var plotW = W - left - right;
    function x(i) { return left + (plotW / (seriesA.length - 1)) * i; }
    function y(value) { return top + ((max - value) / (max - min)) * plotH; }
    function lineFor(series) {
      return series.map(function (p, i) { return (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ' ' + y(p.value).toFixed(1); }).join(' ');
    }
    var out = [];
    out.push('<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(title) + '">');
    out.push('<text x="' + left + '" y="20" font-size="15" font-weight="700" fill="' + NAVY + '">' + esc(title) + '</text>');
    out.push('<g font-size="13" fill="#5b6b7a"><circle cx="' + (W - 260) + '" cy="16" r="5" fill="' + TEAL + '"/><text x="' + (W - 248) + '" y="20">' + esc(labelA) + '</text><circle cx="' + (W - 120) + '" cy="16" r="5" fill="' + AMBER + '"/><text x="' + (W - 108) + '" y="20">' + esc(labelB) + '</text></g>');
    [0, 3, 6, 9].forEach(function (v) {
      out.push('<line x1="' + left + '" y1="' + y(v) + '" x2="' + (W - right) + '" y2="' + y(v) + '" stroke="' + GRID + '" stroke-width="1"/>');
      out.push('<text x="' + (left - 6) + '" y="' + (y(v) + 4) + '" font-size="12" fill="#5b6b7a" text-anchor="end">' + v + '%</text>');
    });
    out.push('<path d="' + lineFor(seriesA) + '" fill="none" stroke="' + TEAL + '" stroke-width="3" stroke-linejoin="round"/>');
    out.push('<path d="' + lineFor(seriesB) + '" fill="none" stroke="' + AMBER + '" stroke-width="3" stroke-linejoin="round"/>');
    seriesA.forEach(function (p, i) {
      out.push('<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1) + '" r="4.5" fill="' + TEAL + '"/>');
      out.push('<text x="' + x(i).toFixed(1) + '" y="' + (y(p.value) - 10).toFixed(1) + '" font-size="12" font-weight="700" fill="' + TEAL + '" text-anchor="middle">' + p.value.toFixed(1) + '%</text>');
    });
    seriesB.forEach(function (p, i) {
      out.push('<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1) + '" r="4.5" fill="' + AMBER + '"/>');
      out.push('<text x="' + x(i).toFixed(1) + '" y="' + (y(p.value) + 18).toFixed(1) + '" font-size="12" font-weight="700" fill="#8a5c00" text-anchor="middle">' + p.value.toFixed(1) + '%</text>');
    });
    seriesA.forEach(function (p, i) {
      out.push('<text x="' + x(i).toFixed(1) + '" y="' + (H - 10) + '" font-size="13" fill="#5b6b7a" text-anchor="middle">' + p.year + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  // Horizontal bars for ranked items, e.g. top 10 states by GDP.
  // items: [{label, value (number), display (string)}].
  function hBars(items, title) {
    var W = 760, rowH = 34, top = 36, labelW = 150, right = 90;
    var H = top + items.length * rowH + 12;
    var max = Math.max.apply(null, items.map(function (d) { return d.value; }));
    var plotW = W - labelW - right;
    var out = [];
    out.push('<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(title) + '">');
    out.push('<text x="0" y="20" font-size="15" font-weight="700" fill="' + NAVY + '">' + esc(title) + '</text>');
    items.forEach(function (d, i) {
      var y = top + i * rowH;
      var w = Math.max(4, (d.value / max) * plotW);
      out.push('<text x="0" y="' + (y + 17) + '" font-size="14" fill="' + NAVY + '">' + esc(d.label) + '</text>');
      out.push('<rect x="' + labelW + '" y="' + (y + 3) + '" width="' + w.toFixed(1) + '" height="20" rx="4" fill="' + (i < 3 ? AMBER : TEAL) + '"/>');
      out.push('<text x="' + (labelW + w + 8).toFixed(1) + '" y="' + (y + 18) + '" font-size="13" font-weight="700" fill="' + NAVY + '">' + esc(d.display) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  // Horizontal percentage bars, e.g. population by age group (shares add to 100%).
  function shareBars(groups, title) {
    var W = 760, rowH = 40, top = 36, labelW = 170, right = 70;
    var H = top + groups.length * rowH + 12;
    var plotW = W - labelW - right;
    var out = [];
    out.push('<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(title) + '">');
    out.push('<text x="0" y="20" font-size="15" font-weight="700" fill="' + NAVY + '">' + esc(title) + '</text>');
    groups.forEach(function (g, i) {
      var y = top + i * rowH;
      var w = Math.max(4, (g.value / 100) * plotW);
      out.push('<text x="0" y="' + (y + 18) + '" font-size="14" fill="' + NAVY + '">' + esc(g.label) + '</text>');
      out.push('<rect x="' + labelW + '" y="' + (y + 4) + '" width="' + w.toFixed(1) + '" height="20" rx="4" fill="' + (i === 1 ? TEAL : AMBER) + '"/>');
      out.push('<text x="' + (labelW + w + 8).toFixed(1) + '" y="' + (y + 19) + '" font-size="13" font-weight="700" fill="' + NAVY + '">' + g.value.toFixed(1) + '%</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  window.StatCharts = { barChart: barChart, lineChart: lineChart, hBars: hBars, shareBars: shareBars };
})();
