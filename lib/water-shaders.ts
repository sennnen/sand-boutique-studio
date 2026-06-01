export const waterVertexShader = /* glsl */ `
  uniform sampler2D uHeightmap;
  uniform float uHeightScale;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vElevation;

  void main() {
    vUv = uv;
    float h = texture2D(uHeightmap, uv).r;
    vElevation = h;
    vec3 displaced = position + normal * h * uHeightScale;

    vec4 world = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const waterFragmentShader = /* glsl */ `
  uniform vec3 uCream;
  uniform vec3 uTeal;
  uniform vec3 uTealDeep;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vElevation;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float NdotV = max(dot(normalize(vNormal), viewDir), 0.0);
    float fresnel = pow(1.0 - NdotV, 2.6);

    float crest = smoothstep(0.02, 0.14, vElevation);
    float trough = smoothstep(-0.06, 0.0, vElevation);

    vec3 shallow = mix(uCream, uTeal, 0.35 + crest * 0.4);
    vec3 deep = mix(shallow, uTealDeep, fresnel * 0.5 + crest * 0.2);

    float alpha = 0.42 + crest * 0.28 + fresnel * 0.22;
    alpha = mix(alpha, 0.25, trough);

    vec3 highlight = vec3(1.0, 0.99, 0.97);
    vec3 col = mix(deep, highlight, fresnel * 0.35);

    gl_FragColor = vec4(col, alpha);
  }
`;
