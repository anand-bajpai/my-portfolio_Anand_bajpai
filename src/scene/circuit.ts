import * as THREE from "three";
import { viewWidth, type Route } from "./labels";

export const initialRotation = [-.15, .26, .34] as const;

export class Circuit extends THREE.Curve<THREE.Vector3> {
  constructor() { super() }
  getPoint(t: number, p = new THREE.Vector3()) {
    const a = t * Math.PI * 2;
    return p.set(Math.sin(a) + 2 * Math.sin(2 * a), Math.cos(a) - 2 * Math.cos(2 * a), -1.16 * Math.sin(3 * a));
  }
}

// Read the three orange ridges straight from the tube's UV rings. The first
// ridge faces the camera in the resting pose. A drag can expose the others.
export function makeProjector(geometry: THREE.TubeGeometry) {
  const { radialSegments, tubularSegments, radius } = geometry.parameters;
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const rings = Array.from({ length: tubularSegments / 3 }, (_, i) => {
    const start = i * 3 * (radialSegments + 1);
    const center = new THREE.Vector3().fromBufferAttribute(position, start)
      .addScaledVector(new THREE.Vector3().fromBufferAttribute(normal, start), -radius);
    const lanes = [26, 2, 14].map(index =>
      new THREE.Vector3().fromBufferAttribute(normal, start + radialSegments * index / 36));
    return { center, lanes, rotated: new THREE.Vector3() };
  });
  const route: Route = rings.map(() => [0, 0, 0]);
  const matrix = new THREE.Matrix4(), surface = new THREE.Vector3(), camera = new THREE.Vector3();

  return (rotation: THREE.Euler) => {
    matrix.makeRotationFromEuler(rotation);
    camera.set(matrix.elements[2], matrix.elements[6], matrix.elements[10]);
    for (const r of rings) r.rotated.copy(r.center).applyMatrix4(matrix);
    for (let i = 0; i < rings.length; i++) {
      const { lanes, rotated } = rings[i];
      let lane = lanes[0];
      if (lane.dot(camera) < .05) lane = lanes[1].dot(camera) > lanes[2].dot(camera) ? lanes[1] : lanes[2];
      surface.copy(lane).applyMatrix4(matrix).multiplyScalar(radius + .018).add(rotated);
      // Fade where another strand passes in front, without GPU readbacks.
      let visibility = THREE.MathUtils.smoothstep(lane.dot(camera), .04, .33);
      for (const other of rings) {
        const c = other.rotated;
        if (c.z <= surface.z + .12) continue;
        const d2 = (surface.x - c.x) ** 2 + (surface.y - c.y) ** 2;
        if (d2 < 1) visibility = Math.min(visibility, THREE.MathUtils.smoothstep(d2, .36, 1));
      }
      route[i][0] = surface.x / viewWidth;
      route[i][1] = -surface.y / viewWidth;
      route[i][2] = visibility;
    }
    return route;
  };
}

// Compute this during server rendering. The fallback client never imports Three.
export function posterRoute(): Route {
  const geometry = new THREE.TubeGeometry(new Circuit(), 300, .67, 36, true);
  const route = makeProjector(geometry)(new THREE.Euler(...initialRotation));
  geometry.dispose();
  for (const row of route) for (let j = 0; j < 3; j++) row[j] = Math.round(row[j] * 10000) / 10000;
  return route;
}
