// ---------------------------------------------------------
// Console clock (IST)
// ---------------------------------------------------------
function updateClock(){
  const el = document.getElementById('consoleClock');
  if(!el) return;
  const now = new Date();
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(now);
  el.textContent = formatted + ' IST';
}
updateClock();
setInterval(updateClock, 1000);

// ---------------------------------------------------------
// Hero oscilloscope trace
// Draws a scrolling multi-band waveform, evoking the QoE /
// signal monitors this role lives in day to day.
// ---------------------------------------------------------
(function scope(){
  const canvas = document.getElementById('scopeCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width, height, dpr;
  function resize(){
    dpr = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  const signalColor = '#55E6C1';
  const gridColor = 'rgba(85, 230, 193, 0.06)';

  let t = 0;

  function drawGrid(){
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    const step = 32;
    for(let x = 0; x < width; x += step){
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for(let y = 0; y < height; y += step){
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  function drawTrace(offset, amp, freq, speed, alpha, lineWidth){
    ctx.beginPath();
    ctx.strokeStyle = signalColor;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = lineWidth;
    const baseline = height * 0.62 + offset;
    for(let x = 0; x <= width; x += 4){
      const y = baseline
        + Math.sin((x * freq) + t * speed) * amp
        + Math.sin((x * freq * 2.3) + t * speed * 1.7) * (amp * 0.25);
      if(x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function frame(){
    ctx.clearRect(0, 0, width, height);
    drawGrid();
    drawTrace(0, 26, 0.012, 0.045, 0.9, 2);
    drawTrace(34, 14, 0.02, 0.03, 0.35, 1.4);
    drawTrace(-30, 10, 0.028, 0.06, 0.22, 1);
    t += 1;
    if(!prefersReducedMotion){
      requestAnimationFrame(frame);
    }
  }

  frame();
})();
