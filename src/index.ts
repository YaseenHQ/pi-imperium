/**
 * pi-imperium: A personal pi (π) package
 *
 * Provides the mathematical constant π and a collection of
 * pi-related calculations, series approximations, and geometry helpers.
 */

/** The mathematical constant π (pi), accurate to JavaScript's double-precision float. */
export const PI = Math.PI;

/**
 * Returns π rounded to the given number of decimal places.
 * @param decimals - Number of decimal places (0–15)
 */
export function roundPi(decimals: number): number {
  if (decimals < 0 || decimals > 15) {
    throw new RangeError("decimals must be between 0 and 15");
  }
  const factor = Math.pow(10, decimals);
  return Math.round(PI * factor) / factor;
}

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------

/**
 * Calculates the circumference of a circle.
 * @param radius - The radius of the circle
 */
export function circumference(radius: number): number {
  if (radius < 0) throw new RangeError("radius must be non-negative");
  return 2 * PI * radius;
}

/**
 * Calculates the area of a circle.
 * @param radius - The radius of the circle
 */
export function circleArea(radius: number): number {
  if (radius < 0) throw new RangeError("radius must be non-negative");
  return PI * radius * radius;
}

/**
 * Calculates the surface area of a sphere.
 * @param radius - The radius of the sphere
 */
export function sphereSurface(radius: number): number {
  if (radius < 0) throw new RangeError("radius must be non-negative");
  return 4 * PI * radius * radius;
}

/**
 * Calculates the volume of a sphere.
 * @param radius - The radius of the sphere
 */
export function sphereVolume(radius: number): number {
  if (radius < 0) throw new RangeError("radius must be non-negative");
  return (4 / 3) * PI * radius * radius * radius;
}

// ---------------------------------------------------------------------------
// Pi approximation algorithms
// ---------------------------------------------------------------------------

/**
 * Approximates π using the Leibniz formula (alternating series).
 * Convergence is slow; use a large number of terms for better accuracy.
 * π/4 = 1 − 1/3 + 1/5 − 1/7 + …
 * @param terms - Number of terms to sum
 */
export function leibniz(terms: number): number {
  if (terms < 1) throw new RangeError("terms must be at least 1");
  let sum = 0;
  for (let i = 0; i < terms; i++) {
    sum += (i % 2 === 0 ? 1 : -1) / (2 * i + 1);
  }
  return 4 * sum;
}

/**
 * Approximates π using the Nilakantha series.
 * Converges faster than Leibniz.
 * π = 3 + 4/(2·3·4) − 4/(4·5·6) + 4/(6·7·8) − …
 * @param terms - Number of terms to sum (after the initial 3)
 */
export function nilakantha(terms: number): number {
  if (terms < 1) throw new RangeError("terms must be at least 1");
  let result = 3;
  for (let i = 1; i <= terms; i++) {
    const n = 2 * i;
    const contribution = 4 / (n * (n + 1) * (n + 2));
    result += i % 2 === 1 ? contribution : -contribution;
  }
  return result;
}

/**
 * Approximates π using the Bailey–Borwein–Plouffe (BBP) formula.
 * Each additional term adds roughly one hexadecimal digit of accuracy.
 * @param terms - Number of terms to sum
 */
export function bbp(terms: number): number {
  if (terms < 1) throw new RangeError("terms must be at least 1");
  let sum = 0;
  for (let k = 0; k < terms; k++) {
    const k8 = 8 * k;
    sum +=
      (1 / Math.pow(16, k)) *
      (4 / (k8 + 1) -
        2 / (k8 + 4) -
        1 / (k8 + 5) -
        1 / (k8 + 6));
  }
  return sum;
}

// ---------------------------------------------------------------------------
// Unit conversion helpers
// ---------------------------------------------------------------------------

/**
 * Converts degrees to radians.
 * @param degrees - Angle in degrees
 */
export function toRadians(degrees: number): number {
  return (degrees * PI) / 180;
}

/**
 * Converts radians to degrees.
 * @param radians - Angle in radians
 */
export function toDegrees(radians: number): number {
  return (radians * 180) / PI;
}
