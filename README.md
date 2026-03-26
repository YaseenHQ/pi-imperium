# pi-imperium

A personal **pi (π)** package for TypeScript/Node.js.
Provides the mathematical constant, geometry helpers, and several series-based approximations of π.

## Installation

```bash
npm install pi-imperium
```

## Usage

```typescript
import {
  PI,
  roundPi,
  circumference,
  circleArea,
  sphereSurface,
  sphereVolume,
  leibniz,
  nilakantha,
  bbp,
  toRadians,
  toDegrees,
} from "pi-imperium";

// The constant
console.log(PI);           // 3.141592653589793

// Rounded
console.log(roundPi(5));  // 3.14159

// Geometry
console.log(circumference(1));  // 6.283185307179586
console.log(circleArea(1));     // 3.141592653589793
console.log(sphereSurface(1));  // 12.566370614359172
console.log(sphereVolume(1));   // 4.1887902047863905

// Approximations
console.log(leibniz(1_000_000));  // ~3.14159
console.log(nilakantha(1000));    // ~3.141593
console.log(bbp(15));             // ~3.141592653589793

// Angle conversions
console.log(toRadians(180));  // 3.141592653589793
console.log(toDegrees(Math.PI)); // 180
```

## API

### Constants

| Export | Description |
|--------|-------------|
| `PI` | The mathematical constant π (`Math.PI`) |

### Rounding

| Function | Description |
|----------|-------------|
| `roundPi(decimals)` | Returns π rounded to `decimals` places (0–15) |

### Geometry

| Function | Description |
|----------|-------------|
| `circumference(radius)` | Circumference of a circle: `2πr` |
| `circleArea(radius)` | Area of a circle: `πr²` |
| `sphereSurface(radius)` | Surface area of a sphere: `4πr²` |
| `sphereVolume(radius)` | Volume of a sphere: `(4/3)πr³` |

### Approximations

| Function | Description |
|----------|-------------|
| `leibniz(terms)` | Leibniz alternating series: `π/4 = 1 − 1/3 + 1/5 − …` |
| `nilakantha(terms)` | Nilakantha series (converges faster than Leibniz) |
| `bbp(terms)` | Bailey–Borwein–Plouffe formula (fast convergence) |

### Angle Conversion

| Function | Description |
|----------|-------------|
| `toRadians(degrees)` | Converts degrees → radians |
| `toDegrees(radians)` | Converts radians → degrees |

## Development

```bash
npm run build   # compile TypeScript
npm test        # run Jest tests
npm run lint    # run ESLint
```

## License

MIT