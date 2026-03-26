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
} from "../index";

describe("PI constant", () => {
  test("equals Math.PI", () => {
    expect(PI).toBe(Math.PI);
  });

  test("starts with 3.14159", () => {
    expect(PI.toString().startsWith("3.14159")).toBe(true);
  });
});

describe("roundPi", () => {
  test("rounds to 0 decimal places", () => {
    expect(roundPi(0)).toBe(3);
  });

  test("rounds to 2 decimal places", () => {
    expect(roundPi(2)).toBe(3.14);
  });

  test("rounds to 5 decimal places", () => {
    expect(roundPi(5)).toBe(3.14159);
  });

  test("throws for negative decimals", () => {
    expect(() => roundPi(-1)).toThrow(RangeError);
  });

  test("throws for decimals > 15", () => {
    expect(() => roundPi(16)).toThrow(RangeError);
  });
});

describe("circumference", () => {
  test("circumference of a unit circle is 2π", () => {
    expect(circumference(1)).toBeCloseTo(2 * Math.PI, 10);
  });

  test("circumference scales linearly with radius", () => {
    expect(circumference(5)).toBeCloseTo(circumference(1) * 5, 10);
  });

  test("circumference of zero-radius circle is 0", () => {
    expect(circumference(0)).toBe(0);
  });

  test("throws for negative radius", () => {
    expect(() => circumference(-1)).toThrow(RangeError);
  });
});

describe("circleArea", () => {
  test("area of a unit circle is π", () => {
    expect(circleArea(1)).toBeCloseTo(Math.PI, 10);
  });

  test("area scales with radius squared", () => {
    expect(circleArea(3)).toBeCloseTo(Math.PI * 9, 10);
  });

  test("area of zero-radius circle is 0", () => {
    expect(circleArea(0)).toBe(0);
  });

  test("throws for negative radius", () => {
    expect(() => circleArea(-2)).toThrow(RangeError);
  });
});

describe("sphereSurface", () => {
  test("surface area of a unit sphere is 4π", () => {
    expect(sphereSurface(1)).toBeCloseTo(4 * Math.PI, 10);
  });

  test("surface area of zero-radius sphere is 0", () => {
    expect(sphereSurface(0)).toBe(0);
  });

  test("throws for negative radius", () => {
    expect(() => sphereSurface(-1)).toThrow(RangeError);
  });
});

describe("sphereVolume", () => {
  test("volume of a unit sphere is (4/3)π", () => {
    expect(sphereVolume(1)).toBeCloseTo((4 / 3) * Math.PI, 10);
  });

  test("volume of zero-radius sphere is 0", () => {
    expect(sphereVolume(0)).toBe(0);
  });

  test("throws for negative radius", () => {
    expect(() => sphereVolume(-1)).toThrow(RangeError);
  });
});

describe("leibniz approximation", () => {
  test("converges toward π with many terms", () => {
    expect(leibniz(1_000_000)).toBeCloseTo(Math.PI, 5);
  });

  test("throws for terms < 1", () => {
    expect(() => leibniz(0)).toThrow(RangeError);
  });
});

describe("nilakantha approximation", () => {
  test("converges faster than Leibniz – accurate to 6 decimals with 1000 terms", () => {
    expect(nilakantha(1000)).toBeCloseTo(Math.PI, 6);
  });

  test("throws for terms < 1", () => {
    expect(() => nilakantha(0)).toThrow(RangeError);
  });
});

describe("bbp approximation", () => {
  test("converges to π with just 15 terms", () => {
    expect(bbp(15)).toBeCloseTo(Math.PI, 14);
  });

  test("throws for terms < 1", () => {
    expect(() => bbp(0)).toThrow(RangeError);
  });
});

describe("toRadians", () => {
  test("converts 180° to π", () => {
    expect(toRadians(180)).toBeCloseTo(Math.PI, 10);
  });

  test("converts 90° to π/2", () => {
    expect(toRadians(90)).toBeCloseTo(Math.PI / 2, 10);
  });

  test("converts 0° to 0", () => {
    expect(toRadians(0)).toBe(0);
  });
});

describe("toDegrees", () => {
  test("converts π to 180°", () => {
    expect(toDegrees(Math.PI)).toBeCloseTo(180, 10);
  });

  test("converts π/2 to 90°", () => {
    expect(toDegrees(Math.PI / 2)).toBeCloseTo(90, 10);
  });

  test("converts 0 to 0°", () => {
    expect(toDegrees(0)).toBe(0);
  });

  test("round-trips with toRadians", () => {
    expect(toDegrees(toRadians(45))).toBeCloseTo(45, 10);
  });
});
