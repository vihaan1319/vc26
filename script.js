$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open  = $("#open");
  var btn_reset = $("#reset");
  var audio = $("#bgMusic")[0];

  // Envelope controls with auto music
  envelope.click(function () { openEnv(); });
  btn_open.click(function ()  { openEnv(); });
  // Close button is unclikable — always flees
  btn_reset.on("click", function (e) { e.preventDefault(); e.stopPropagation(); });

  function openEnv() { 
    envelope.addClass("open").removeClass("close");
    if (audio) audio.play().catch(function(){});
  }

  // ── Runaway Close Button ──────────────────────────────────────────
  var closeBtn = btn_reset[0];
  var openBtn  = btn_open[0];

  // Position the close button initially with a safe gap below the open button
  function initCloseBtnPos() {
    var or   = openBtn.getBoundingClientRect();
    var bw   = closeBtn.offsetWidth;

    // Centre horizontally under open button, with a 20px vertical gap
    var left = or.left + (or.width - bw) / 2;
    var top  = or.bottom + 20;

    $(closeBtn).css({
      position  : "fixed",
      left      : left,
      top       : top,
      width     : or.width,          // same width as open button
      zIndex    : 999,
      transition: "left 0.25s cubic-bezier(0.22,1,0.36,1), top 0.25s cubic-bezier(0.22,1,0.36,1)"
    });
  }
  initCloseBtnPos();

  function getRandomPos() {
    var margin = 24;
    var bw     = closeBtn.offsetWidth;
    var bh     = closeBtn.offsetHeight;
    var maxX   = window.innerWidth  - bw - margin;
    var maxY   = window.innerHeight - bh - margin;
    var or     = openBtn.getBoundingClientRect();
    var pad    = 30; // gap from open button

    var newLeft, newTop, attempts = 0, overlaps;
    do {
      newLeft  = margin + Math.random() * maxX;
      newTop   = margin + Math.random() * maxY;
      overlaps = (
        newLeft          < or.right  + pad &&
        newLeft + bw     > or.left   - pad &&
        newTop           < or.bottom + pad &&
        newTop  + bh     > or.top    - pad
      );
      attempts++;
    } while (overlaps && attempts < 30);

    return { left: newLeft, top: newTop };
  }

  // Flee the instant cursor enters — mouseenter fires before any click
  $(closeBtn).on("mouseenter touchstart", function (e) {
    e.preventDefault();
    var pos = getRandomPos();
    $(closeBtn).css({ left: pos.left, top: pos.top });
  });

  // Re-init if window resizes
  $(window).on("resize", initCloseBtnPos);
});