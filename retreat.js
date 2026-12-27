// Fills this page with the current retreat, as edited by an organiser on the
// crew site. The words already in the HTML are the fallback if that site
// cannot be reached, so keep them close to the truth.
//
// Mark an element with data-r="..." (see FILL). Everything is added as text,
// never as HTML.
(function () {
  var API = 'https://dharma-circle-private.vercel.app/api/retreat';
  var CREW = 'https://dharma-circle-private.vercel.app';
  var preview = location.hash === '#preview';
  var shown = '';

  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function paragraphs(text) { return text.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).map(function (p) {
    var e = el('p', p.trim()); e.style.whiteSpace = 'pre-line'; return e;
  }); }
  function lines(text) { return text.split('\n').map(function (l) { return l.trim(); }).filter(Boolean); }
  function lower(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  var FILL = {
    heading: function (r) { return r.title + ', ' + r.short_dates.replace(/ \d{4}/g, ''); },
    title: function (r) { return r.title; },
    subtitle: function (r) { return r.title + ' · ' + r.dates; },
    dates: function (r) { return r.dates; },
    short_dates: function (r) { return r.short_dates; },
    where: function (r) { return [r.place, r.venue].filter(Boolean).join('. '); },
    shape: function (r) { return r.shape; },
    staying: function (r) { return r.staying; },
    host: function (r) { return r.host; },
    where_note: function (r) { return r.where_note; },
    accommodation_hint: function (r) { return r.accommodation_hint; },
    signup_label: function (r) { return r.form_open && !r.finished ? 'Sign up for ' + r.month : r.title; },
    letter: function (r) { return paragraphs(r.letter); },
    about: function (r) { return paragraphs(r.about); },
    thanks: function (r) { return paragraphs(r.thanks); },
    closed_message: function (r) { return r.finished ? 'This retreat has finished. Thank you to everyone who came.' : r.closed_message; },
    bring: function (r) {
      return lines(r.bring).map(function (line) {
        var li = el('li'), at = line.indexOf(':');
        if (at === -1) li.append(el('b', line));
        else li.append(el('b', line.slice(0, at + 1)), line.slice(at + 1));
        return li;
      });
    },
    days: function (r) {
      return r.days.map(function (d) {
        var p = d.label.split(' '), li = el('li', '', 'day'), what = el('span', '', 'day-what');
        what.append(el('b', d.title));
        if (d.note) what.append(el('span', d.note));
        li.append(el('span', p[0].slice(0, 3) + ' ' + p[1] + ' ' + p[2].slice(0, 3), 'day-date'), what);
        return li;
      });
    },
    day_lines: function (r) {
      return r.days.filter(function (d) { return d.title; }).map(function (d) {
        return el('div', d.label.split(' ')[0] + (r.days.length > 7 ? ' ' + d.label.split(' ')[1] : '') + ': ' + d.title + (d.note ? ', ' + lower(d.note) : ''));
      });
    }
  };

  function apply(r) {
    var key = JSON.stringify(r);
    if (key === shown) return;
    shown = key;
    var open = r.form_open && !r.finished;
    document.querySelectorAll('[data-r]').forEach(function (e) {
      var v = FILL[e.dataset.r](r);
      var empty = !v.length;
      if (Array.isArray(v)) e.replaceChildren.apply(e, v); else e.textContent = v;
      // Take the heading or label away with it when there is nothing to say.
      (e.closest('[data-r-wrap]') || e).style.display = empty ? 'none' : '';
    });
    document.querySelectorAll('[data-r-when]').forEach(function (e) {
      e.style.display = (e.dataset.rWhen === 'open') === open ? '' : 'none';
    });
    document.querySelectorAll('[data-r-ics]').forEach(function (e) { e.href = API + '?format=ics'; });
    document.title = (document.getElementById('signup') ? 'Sign up, ' : '') + r.title + ', ' + r.short_dates + ' | Dharma Circle';
    if (window.dcFillForm) window.dcFillForm(r);
    window.dcRetreat = r;
  }

  if (preview) {
    var note = el('div', 'Preview. Not saved, and the form will not send.', 'callout');
    note.style.cssText = 'position:sticky;top:0;z-index:50;margin:0;text-align:center';
    document.body.prepend(note);
    window.dcPreview = true;
    // Following a link would leave the preview for the real, working form.
    document.addEventListener('click', function (e) { if (e.target.closest('a')) e.preventDefault(); });
    window.addEventListener('message', function (e) {
      // Only the crew site, showing this page in a frame, may fill it in.
      if (e.source !== window.parent || (e.origin !== CREW && e.origin !== location.origin)) return;
      if (e.data && e.data.type === 'dc-preview') apply(e.data.retreat);
    });
    if (window.parent !== window) { window.parent.postMessage('dc-preview-ready', '*'); return; }
    note.textContent = 'This is the saved version. To preview changes, use the edit page on the crew site.';
  }

  // Last visit's copy first, so a returning visitor sees no change of words.
  try {
    var kept = JSON.parse(localStorage.getItem('dc-retreat'));
    if (kept) apply(kept);
  } catch (e) { /* carry on */ }
  fetch(API).then(function (res) { return res.ok ? res.json() : Promise.reject(); }).then(function (data) {
    apply(data.retreat);
    try { localStorage.setItem('dc-retreat', JSON.stringify(data.retreat)); } catch (e) { /* private window */ }
  }).catch(function () { /* the page's own words stay */ });
})();
