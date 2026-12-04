const vertexShader = `
  attribute vec2 aSurface;
  uniform vec2 uFit;
  uniform vec2 uAngles;
  uniform float uForm;

  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vSurface;

  vec3 center(float t) {
    float radius = 1.28 + 0.62 * cos(3.0 * t);
    vec3 knot = vec3(radius * cos(2.0 * t), radius * sin(2.0 * t), 0.71 * sin(3.0 * t));
    vec3 orbit = vec3(1.58 * cos(2.0 * t), 1.56 * sin(2.0 * t), 0.57 * sin(3.0 * t));
    vec3 ring = vec3(1.65 * cos(t), 1.65 * sin(t), 0.15 * sin(2.0 * t));
    return mix(mix(knot, orbit, min(uForm, 1.0)), ring, max(uForm - 1.0, 0.0));
  }

  vec2 rotate(vec2 point, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    return vec2(c * point.x - s * point.y, s * point.x + c * point.y);
  }

  vec3 orient(vec3 point) {
    point.yz = rotate(point.yz, uAngles.x);
    point.xz = rotate(point.xz, uAngles.y);
    point.xy = rotate(point.xy, -0.22);
    return point;
  }

  void main() {
    float t = aSurface.x;
    float s = aSurface.y;
    vec3 tangent = normalize(center(t + 0.004) - center(t - 0.004));
    vec3 lateral = normalize(cross(tangent, vec3(0.0, 0.0, 1.0)));
    vec3 vertical = normalize(cross(tangent, lateral));
    float twist = mix(t * 2.0 + 0.53 * sin(t * 3.0 + uForm) + 0.27, 0.23 * sin(2.0 * t), max(uForm - 1.0, 0.0));
    vec3 across = cos(twist) * lateral + sin(twist) * vertical;
    vec3 normal = normalize(cross(tangent, across));
    float breadth = 0.43 + 0.12 * sin(t * 3.0 + 1.0);
    vec3 position = orient(center(t) + across * s * breadth + normal * s * s * 0.1);
    vNormal = orient(normalize(normal - across * s * 0.36));
    vPosition = position;
    vSurface = aSurface;
    gl_Position = vec4(position.xy * uFit, -position.z * 0.25, 1.0 - position.z * 0.115);
  }
`;

const fragmentShader = `
  precision mediump float;

  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vSurface;

  void main() {
    vec3 normal = normalize(vNormal);
    if (normal.z < 0.0) normal *= -1.0;
    float facing = max(normal.z, 0.0);
    float iridescence = 0.5 + 0.5 * sin(vPosition.x * 1.3 + normal.x * 2.8 - vPosition.y * 1.4);
    float light = max(dot(normal, normalize(vec3(-0.48, 0.63, 0.62))), 0.0);
    float edge = pow(1.0 - facing, 2.05);
    float specular = pow(max(dot(normal, normalize(vec3(-0.30, 0.41, 0.86))), 0.0), 15.0);
    float rim = smoothstep(0.915, 1.0, abs(vSurface.y));
    float grain = 0.5 + 0.5 * cos(vSurface.y * 82.0 + sin(vSurface.x * 3.0) * 1.9);
    float glint = pow(0.5 + 0.5 * cos(vSurface.x * 4.0 - uTime * 0.64), 12.0);

    vec3 cobalt = vec3(0.22, 0.29, 0.72);
    vec3 violet = vec3(0.57, 0.37, 0.83);
    vec3 color = mix(cobalt, violet, iridescence);
    color = mix(color, vec3(0.75, 0.85, 1.0), light * 0.48);
    color = mix(color, vec3(0.87, 0.77, 1.0), edge * 0.63);
    color = mix(color, vec3(0.98, 0.96, 1.0), specular * 0.78 + rim * 0.17);
    color += 0.115 * pow(grain, 3.0) * (0.6 + glint * 0.4) + glint * 0.055;
    gl_FragColor = vec4(color, 1.0);
  }
`;

export type SculptureFrame = {
  pitch: number;
  yaw: number;
  form: number;
  time: number;
};

const createShader = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  gl.deleteShader(shader);
  return null;
};

export const createSculpture = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) return null;

  const vertex = createShader(gl, gl.VERTEX_SHADER, vertexShader);
  const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) {
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    gl.deleteProgram(program);
    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const vertexBuffer = gl.createBuffer();
  if (!vertexBuffer) {
    gl.deleteProgram(program);
    return null;
  }

  const turns = 328;
  const strips = 18;
  const vertices: number[] = [];
  for (let segment = 0; segment < turns; segment++) {
    const start = segment * 2 * Math.PI / turns;
    const end = (segment + 1) * 2 * Math.PI / turns;
    for (let strip = 0; strip < strips; strip++) {
      const left = 2 * strip / strips - 1;
      const right = 2 * (strip + 1) / strips - 1;
      vertices.push(start, left, end, left, start, right, start, right, end, left, end, right);
    }
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  const surface = gl.getAttribLocation(program, "aSurface");
  gl.enableVertexAttribArray(surface);
  gl.vertexAttribPointer(surface, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  const fit = gl.getUniformLocation(program, "uFit");
  const angles = gl.getUniformLocation(program, "uAngles");
  const form = gl.getUniformLocation(program, "uForm");
  const time = gl.getUniformLocation(program, "uTime");

  return {
    resize(width: number, height: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      const aspect = width / height;
      gl.uniform2f(fit, 0.426 * Math.min(1, 1 / aspect), 0.426 * Math.min(1, aspect));
    },
    draw(frame: SculptureFrame) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(angles, frame.pitch, frame.yaw);
      gl.uniform1f(form, frame.form);
      gl.uniform1f(time, frame.time);
      gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 2);
    },
    dispose() {
      gl.deleteBuffer(vertexBuffer);
      gl.deleteProgram(program);
    },
  };
};
