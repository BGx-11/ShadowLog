// Each point in the portfolio sculpture stores x, y, depth and radius.
const vertex = `#version 300 es
layout(location=0) in vec4 point;
uniform vec2 tilt;
uniform float pixels, phase;
out float alpha;
void main() {
  float id = float(gl_VertexID);
  float seed = fract(sin(mod(id,1027.3)) * 2081.0);
  float loose = 1.0 - smoothstep(seed*.32, seed*.32+.68, phase);
  vec2 dir = vec2(sin(id), cos(id));
  vec2 pos = point.xy + point.z*tilt + dir*loose*(.3+seed*.56);
  gl_Position = vec4(pos/1.4,0.,1.);
  float size = point.w*pixels/69.;
  gl_PointSize = max(1.,size);
  alpha = min(1.,size*size) * (1.-loose*.96);
}`;
const fragment = `#version 300 es
precision highp float;
in float alpha;
out vec4 color;
void main(){
  float a = (1.-smoothstep(.3,.5,length(gl_PointCoord-.5)))*alpha;
  color=vec4(.055,.055,.047,1.)*a;
}`;

export async function draw(canvas, signal) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false });
  if (!gl) return;
  const response = await fetch('/computer.bin', { signal });
  if (!response.ok) return;
  const points = new Int16Array(await response.arrayBuffer());
  if (signal.aborted || !points.length || points.length % 4) return;
  const program = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.SHORT, true, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const tilt = gl.getUniformLocation(program, 'tilt');
  const phase = gl.getUniformLocation(program, 'phase');
  const pixels = gl.getUniformLocation(program, 'pixels');
  const frame = canvas.parentElement;
  let dx = 0,
    dy = 0,
    x = 0,
    y = 0,
    raf = 0,
    visible = false,
    start;
  function request() {
    if (visible && !raf) raf = requestAnimationFrame(paint);
  }
  function paint(now) {
    raf = 0;
    if (!visible || gl.isContextLost()) return;
    start ??= now;
    const t = Math.min(1, (now - start) / 1070);
    x += (dx - x) * 0.13;
    y += (dy - y) * 0.13;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(tilt, x, y);
    gl.uniform1f(phase, t);
    gl.drawArrays(gl.POINTS, 0, points.length / 4);
    frame.dataset.drawn = 'true';
    if (t < 1 || Math.abs(x - dx) + Math.abs(y - dy) > 0.0003) request();
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(2304, Math.round(canvas.clientWidth * Math.max(1.8, devicePixelRatio)));
    canvas.width = canvas.height = size;
    gl.viewport(0, 0, size, size);
    gl.uniform1f(pixels, size / 1.4);
    request();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    request();
  });
  resize.observe(canvas);
  observer.observe(frame);
  frame.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      const rect = frame.getBoundingClientRect();
      dx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.43;
      dy = (0.5 - (e.clientY - rect.top) / rect.height) * 0.34;
      request();
    },
    { signal },
  );
  frame.addEventListener(
    'pointerleave',
    () => {
      dx = dy = 0;
      request();
    },
    { signal },
  );
  canvas.addEventListener(
    'webglcontextlost',
    () => {
      delete frame.dataset.drawn;
    },
    { signal },
  );
  return () => {
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(raf);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    delete frame.dataset.drawn;
  };
}
