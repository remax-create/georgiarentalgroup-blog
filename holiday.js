/* Happy Holidays banner. Shows Dec 1 through Jan 2, then hides itself automatically. */
(function () {
  var now = new Date();
  var m = now.getMonth(), d = now.getDate();
  var inSeason = m === 11 || (m === 0 && d <= 2);
  if (!inSeason) return;
  try { if (sessionStorage.getItem('grgHolidayClosed') === '1') return; } catch (e) {}

  var css = '' +
    '.grg-holiday{position:relative;overflow:hidden;clear:both;float:none;display:block;width:100%;box-sizing:border-box;background:linear-gradient(135deg,#0d2847 0%,#006298 100%);color:#fff;font-family:Montserrat,Inter,system-ui,sans-serif;text-align:center;border-bottom:4px solid #ff993b}' +
    '.grg-holiday .gh-in{position:relative;z-index:2;max-width:1100px;margin:0 auto;padding:22px 52px 0}' +
    '.grg-holiday .gh-lights{position:absolute;top:0;left:0;right:0;height:14px;z-index:2;display:flex;justify-content:space-around}' +
    '.grg-holiday .gh-lights i{width:10px;height:14px;border-radius:0 0 50% 50%;display:block;animation:ghBlink 1.6s infinite}' +
    '.grg-holiday .gh-lights i:nth-child(4n+1){background:#ff993b}.grg-holiday .gh-lights i:nth-child(4n+2){background:#e63946;animation-delay:.4s}' +
    '.grg-holiday .gh-lights i:nth-child(4n+3){background:#7bd389;animation-delay:.8s}.grg-holiday .gh-lights i:nth-child(4n){background:#ffd166;animation-delay:1.2s}' +
    '@keyframes ghBlink{0%,100%{opacity:1;box-shadow:0 0 8px currentColor}50%{opacity:.35;box-shadow:none}}' +
    '.grg-holiday h2{margin:6px 0 4px;color:#fff;font:800 clamp(22px,3.4vw,34px)/1.15 Montserrat,sans-serif;letter-spacing:.02em}' +
    '.grg-holiday h2{display:flex;align-items:center;justify-content:center;gap:14px}' +
    '.grg-holiday h2 .gh-o{color:#ff993b}.grg-holiday .gh-tree{font-style:normal;flex:0 0 auto;font-size:1.1em}' +
    '.grg-holiday p{margin:0 auto;max-width:720px;font:500 clamp(14px,1.8vw,17px)/1.5 Inter,system-ui,sans-serif;color:#e6f0f7}' +
    '.grg-holiday .gh-ticker{overflow:hidden;white-space:nowrap;margin:12px 0 0;padding:9px 0;position:relative;z-index:2;background:rgba(0,0,0,.22);border-top:1px solid rgba(255,255,255,.15)}' +
    '.grg-holiday .gh-track{display:inline-block;padding-left:100%;animation:ghScroll 32s linear infinite;font:600 clamp(14px,1.8vw,17px)/1.4 Inter,system-ui,sans-serif;color:#e6f0f7}' +
    '.grg-holiday .gh-ticker:hover .gh-track{animation-play-state:paused}' +
    '.grg-holiday .gh-track em{font-style:normal;color:#ff993b;margin:0 18px}' +
    '@keyframes ghScroll{to{transform:translateX(-100%)}}' +
    '@media (prefers-reduced-motion:reduce){.grg-holiday .gh-track{animation:none;padding-left:0;white-space:normal}}' +
    '.grg-holiday a.gh-link{color:#ffd166;font-weight:700;text-decoration:underline;text-underline-offset:3px}' +
    '.grg-holiday .gh-x{position:absolute;top:10px;right:12px;z-index:3;background:rgba(255,255,255,.15);border:0;color:#fff;width:30px;height:30px;border-radius:50%;font-size:18px;line-height:30px;cursor:pointer}' +
    '.grg-holiday .gh-x:hover{background:rgba(255,255,255,.3)}' +
    '.grg-holiday .gh-snow{position:absolute;inset:0;z-index:1;pointer-events:none}' +
    '.grg-holiday .gh-snow b{position:absolute;top:-12px;color:#fff;opacity:.55;animation:ghFall linear infinite;font-weight:400}' +
    '@keyframes ghFall{to{transform:translateY(220px) rotate(180deg)}}' +
    '@media (prefers-reduced-motion:reduce){.grg-holiday .gh-snow{display:none}.grg-holiday .gh-lights i{animation:none}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var lights = '';
  for (var i = 0; i < 28; i++) lights += '<i></i>';
  var snow = '';
  for (var s = 0; s < 22; s++) {
    snow += '<b style="left:' + (Math.random() * 100).toFixed(1) + '%;font-size:' + (8 + Math.random() * 12).toFixed(0) +
      'px;animation-duration:' + (5 + Math.random() * 7).toFixed(1) + 's;animation-delay:-' + (Math.random() * 10).toFixed(1) + 's">&#10052;</b>';
  }

  var box = document.createElement('section');
  box.className = 'grg-holiday';
  box.setAttribute('aria-label', 'Happy Holidays from Georgia Rental Group');
  box.innerHTML =
    '<div class="gh-lights" aria-hidden="true">' + lights + '</div>' +
    '<div class="gh-snow" aria-hidden="true">' + snow + '</div>' +
    '<div class="gh-in">' +
      '<h2><i class="gh-tree" aria-hidden="true">&#127876;</i><span class="gh-t">Happy Holidays <span class="gh-o">from Georgia <span style="white-space:nowrap">Rental Group</span></span></span><i class="gh-tree" aria-hidden="true">&#127876;</i></h2>' +
          '</div>' +
    '<div class="gh-ticker"><span class="gh-track">' +
        'Thank you to every owner and resident we get to work with <em>&#10052;</em> ' +
        'Wishing you a holly jolly Christmas from our family to yours <em>&#10052;</em> ' +
        'May your pipes stay unfrozen and your rent arrive on time <em>&#10052;</em> ' +
        '<a class="gh-link" href="https://blog.georgiarentalgroup.com/freeze-proof-rental-georgia/">Freeze-proof your rental &rarr;</a> <em>&#127876;</em>' +
      '</span></div>' +
    '<button class="gh-x" type="button" aria-label="Close holiday banner">&times;</button>';

  function place() {
    var isBuildium = /managebuilding\.com$/i.test(location.hostname);
    if (isBuildium && !/^\/resident\/public/i.test(location.pathname)) return;
    var anchor = isBuildium ? (document.getElementById('main-nav-mobile-more-menu') || document.getElementById('navbar-main') || document.querySelector('header'))
                            : document.querySelector('header');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling);
    else document.body.insertBefore(box, document.body.firstChild);
    box.querySelector('.gh-x').addEventListener('click', function () {
      box.remove();
      try { sessionStorage.setItem('grgHolidayClosed', '1'); } catch (e) {}
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place); else place();
})();
