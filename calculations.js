/* Pure calculation functions, independent of the browser UI. */
(function(root) {
  "use strict";
  const parse = value => {
    const str = String(value ?? "").trim().replace(/−/g, "-").replace(",", ".");
    if (!str) return null;
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(str)) return NaN;
    const n = Number(str);
    return Number.isFinite(n) ? n : NaN;
  };
  const quarter = n => {
    // Sheets ROUND rounds ties away from zero; Math.round alone does not.
    const q = Math.sign(n) * Math.round(Math.abs(n) * 4) / 4;
    return Object.is(q, -0) ? 0 : q;
  };
  const orthogonal = a => (a + 89) % 180 + 1;
  const vertex = (f, dMm) => {
    const den = 1 - dMm / 1000 * f;
    if (den <= 0) throw new RangeError("Vertex correction is undefined at or beyond this focal distance.");
    const value = f / den;
    if (!Number.isFinite(value)) throw new RangeError("The corrected power is not finite.");
    return value;
  };
  const ocular = (s, c, a, d) => {
    if (![s, c, d].every(Number.isFinite)) throw new Error("Enter numeric sphere, cylinder and BVD.");
    if (d < 0) throw new Error("BVD must be zero or positive.");
    if (c !== 0 && (!Number.isInteger(a) || a < 1 || a > 180)) throw new Error("Enter a whole-number axis from 1 to 180.");
    if (c === 0 && a !== null && (!Number.isInteger(a) || a < 1 || a > 180)) throw new Error("Axis must be blank or a whole number from 1 to 180.");
    // Axis meridian has sphere power; its perpendicular has sphere + cylinder.
    const m1 = s, m2 = s + c;
    const v1 = vertex(m1, d), v2 = vertex(m2, d);
    const cyl = v2 - v1;
    if (![m2, cyl].every(Number.isFinite)) throw new RangeError("Power is outside the numerical range.");
    return { m1, m2, a1: c === 0 ? null : a, a2: c === 0 ? null : orthogonal(a), v1, v2, raw: {s:v1,c:cyl,a:cyl===0?null:a}, rounded:{s:quarter(v1),c:quarter(cyl),a:quarter(cyl)===0?null:a} };
  };
  const kToD = k => {
    if (!Number.isFinite(k) || k < 0) throw new Error("Enter a non-negative difference in radii.");
    const value = k * 5;
    if (!Number.isFinite(value)) throw new Error("Value is outside the numerical range.");
    return value;
  };
  const dToK = d => {
    if (!Number.isFinite(d) || d < 0) throw new Error("Enter a non-negative cylinder magnitude.");
    return d / 5;
  };
  // Morgan et al., Academy 2024: the model uses cycloplegic SER and mean
  // anterior corneal radius, not dioptric K. Female=1; male=0.
  const axialLength = (age, sex, k1, k2, sphere, cylinder) => {
    if (![age,k1,k2,sphere,cylinder].every(Number.isFinite)) throw new Error("Enter numerical values for age, both K radii, sphere and cylinder.");
    if (age <= 0 || age > 120) throw new Error("Enter age in years between 0 and 120 (exclusive of zero).");
    if (sex !== 0 && sex !== 1) throw new Error("Select the sex coding used by the original model.");
    if (k1 < 4 || k1 > 12 || k2 < 4 || k2 > 12) throw new Error("Check keratometry: enter both radii in mm, not dioptres (4–12 mm input check).");
    const k = (k1 + k2) / 2;
    const ser = sphere + cylinder / 2;
    const reciprocal = 0.19992 / k + 0.00068 * ser - 0.00005 * age + 0.00043 * sex + 0.01690;
    if (!(reciprocal > 0) || !Number.isFinite(reciprocal)) throw new Error("These inputs do not produce a positive finite axial length.");
    const length = 1 / reciprocal;
    if (!Number.isFinite(length)) throw new Error("The predicted axial length is outside the numerical range.");
    return {k,ser,length,reciprocal,outsidePopulation:age<6||age>15||ser>=0};
  };
  // Synthetic teaching examples; these ranges are deliberately conservative,
  // not clinical reference limits. Sample in standard prescription increments.
  const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const decimal = n => n.toFixed(2);
  const example = (topic, previous = [], current = []) => {
    const make = () => {
      if (topic === "ocular") {
        const sphere = randInt(-60,40) / 4;
        const cylinder = -randInt(0,24) / 4;
        return [decimal(sphere),decimal(cylinder),cylinder === 0 ? "" : String(randInt(1,36)*5),String(randInt(10,14))];
      }
      if (topic === "cornea") {
        // Independent examples for the two conversion directions.
        return [decimal(randInt(1,12)*0.05),decimal(randInt(1,12)*0.25)];
      }
      if (topic === "axial") {
        // Stay inside the original model's juvenile myopic study population.
        const k1 = randInt(153,162)/20;
        const k2 = k1-randInt(1,6)/20;
        return [String(randInt(8,12)),String(randInt(0,1)),decimal(k1),decimal(k2),decimal(-randInt(3,16)/4),decimal(-randInt(0,5)/4)];
      }
      throw new Error("Unknown example topic");
    };
    const same = (a,b) => a.length === b.length && a.every((v,i)=>parse(v) === parse(b[i]));
    // On the corneal page, ensure BOTH independently displayed cases change.
    const repeats = (next, old) => same(next,old) || (topic === "cornea" &&
      next.some((v,i)=>parse(v)===parse(old[i])));
    let next;
    do { next=make(); } while(repeats(next,previous)||repeats(next,current));
    return next;
  };
  const api = {parse,quarter,orthogonal,vertex,ocular,kToD,dToK,axialLength,example};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CLMath = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
