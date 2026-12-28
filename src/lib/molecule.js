import {
  WebGLRenderer, Scene, Group, OrthographicCamera, SphereGeometry,
  CylinderGeometry, Mesh, Vector3, ShaderMaterial,
} from "three";

// Studio highlights in view space keep the glass readable as the model turns.
// One material per tint, no environment downloads or offscreen render passes.
function glass(blue) {
  return new ShaderMaterial({
    uniforms: { blue: { value: blue } },
    vertexShader: `
      varying vec3 vNormalView;
      void main() {
        vNormalView = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 vNormalView;
      uniform float blue;
      void main() {
        vec3 n = normalize(vNormalView);
        vec3 r = reflect(vec3(0.,0.,-1.), n);
        float edge = 1. - max(0.,n.z);
        float caustic = smoothstep(.28,.95,-n.y+.22*n.x);
        vec3 ice = mix(vec3(.26,.51,.79),vec3(.88,.97,1.),.52-.41*r.y);
        vec3 cobalt = mix(vec3(.001,.018,.11),vec3(.002,.19,.84),.5+.45*n.x-.23*r.y);
        vec3 c = mix(ice,cobalt,blue);
        // Curved inner reflection and a narrow rim of refracted light.
        float ring = length(n.xy + vec2(.06,.08));
        c *= .64 + .36*smoothstep(.61,.7,ring);
        c += vec3(.03,.54,.92)*pow(caustic,2.);
        c += vec3(.3,.72,1.) * exp(-90.*abs(ring-.81)) * (.5-.5*n.y);
        c += vec3(.6,.88,1.) * exp(-95.*abs(n.y+.74-.22*n.x*n.x)) * caustic;
        c *= 1.-.84*smoothstep(.33,.82,edge);
        c += vec3(.46,.78,1.)*smoothstep(.76,1.,edge);
        float lamp = max(0.,dot(n,normalize(vec3(-.43,.66,.61))));
        c += vec3(.85,.96,1.)*(.18*pow(lamp,12.)+1.3*pow(lamp,160.));
        float strip = smoothstep(.96,.998,abs(r.x+.18*r.y));
        c += vec3(.8,.94,1.)*strip*(.5+.45*r.y);
        c += vec3(.52,.75,1.)*smoothstep(.96,1.,r.y);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  });
}

// x, y, z, radius, tint, parent. Decorative structure, not a product formula.
const nodes = [
  [0,0,0,1.03,1,-1],
  [-1.66,1.08,-.53,.69,0,0],
  [-2.83,.52,-.05,.36,1,1],
  [-1.51,-.96,.76,.45,0,0],
  [-2.55,-1.67,.35,.61,1,3],
  [1.68,1.15,.42,.7,1,0],
  [2.95,1.85,-.25,.36,0,5],
  [1.87,-.48,-.72,.63,0,0],
  [2.82,-1.35,-.13,.4,1,7],
  [.75,-1.72,.68,.51,1,0],
  [.12,1.96,-.42,.38,0,0],
  [-.56,-1.58,-1.05,.29,0,0],
];

/** @param {HTMLCanvasElement} canvas */
export function createMolecule(canvas) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4,4,3,-3,.1,30);
  camera.position.z = 12;
  const model = new Group();
  scene.add(model);
  const sphere = new SphereGeometry(1,48,32);
  const cylinder = new CylinderGeometry(.105,.105,1,24);
  const materials = [glass(0),glass(1)];
  const up = new Vector3(0,1,0);
  const parts = nodes.map(([x,y,z,r,tint,parent]) => {
    const atom = new Mesh(sphere, materials[tint]);
    const bond = parent < 0 ? null : new Mesh(cylinder, materials[0]);
    model.add(atom);
    if (bond) model.add(bond);
    return { atom, bond, parent, point: new Vector3(x,y,z), r };
  });
  const pose = { x: 0, y: 0, assembly: 0, scroll: 0 };
  const direction = new Vector3();
  function draw() {
    model.rotation.set(pose.x + .13 * pose.scroll, pose.y + .32 * (1-pose.assembly), .045*pose.scroll);
    parts.forEach(({ atom, bond, parent, point, r }, i) => {
      const progress = Math.min(1, Math.max(0, pose.assembly*1.4 - i*.035));
      atom.position.copy(point).multiplyScalar(1+.32*(1-progress)+.1*pose.scroll);
      atom.scale.setScalar(r*(.12+.88*progress));
      if (!bond) return;
      const base = parts[parent].atom.position;
      direction.subVectors(atom.position,base);
      bond.position.copy(base).addScaledVector(direction,.5);
      bond.scale.set(progress, direction.length(), progress);
      bond.quaternion.setFromUnitVectors(up, direction.normalize());
    });
    renderer.render(scene,camera);
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(w,h,false);
    const half = Math.max(2.84,3.75*h/w);
    camera.top = half;
    camera.bottom = -half;
    camera.right = half*w/h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    draw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    pose, draw,
    dispose() {
      observer.disconnect();
      sphere.dispose();
      cylinder.dispose();
      materials.forEach(material => material.dispose());
      renderer.dispose();
    },
  };
}
