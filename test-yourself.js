/* Self-marking teaching exercises. All scenarios and calculations stay on-device. */
(function () {
  "use strict";
  const math = typeof module !== "undefined" && module.exports ? require("./calculations.js") : window.CLMath;
  const pick = items => items[Math.floor(Math.random() * items.length)];
  const integer = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const signed = (n, dp = 2) => (n < 0 ? "−" : n > 0 ? "+" : "") + Math.abs(n).toFixed(dp);
  const fixed = (n, dp = 2) => n.toFixed(dp);
  const rounded = n => Number(n.toFixed(2));
  const field = (label, unit, expected, dp = 2, sign = false) => ({
    label, unit, expected, dp, sign, display: (sign ? signed(expected, dp) : fixed(expected, dp)) + " " + unit
  });
  function question(type, previous) {
    let q;
    if (type === "ocular") {
      const s = pick([-1, 1]) * integer(12, 40) / 4;
      const c = -integer(3, 12) / 4;
      const a = integer(1, 36) * 5, d = integer(10, 14);
      const r = math.ocular(s, c, a, d);
      q = {
        prompt: "A spectacle prescription is " + signed(s) + " / " + signed(c) + " × " + a + " at a back vertex distance of " + d + " mm. Calculate the ocular refraction at the corneal plane.",
        instruction: "Use minus-cylinder form. Round the final sphere and cylinder independently to the nearest 0.25 D; enter the axis in degrees (1–180). Keep full precision until the final step.",
        fields: [field("Answer sphere", "D", r.rounded.s, 2, true), field("Answer cylinder", "D", r.rounded.c, 2, true), field("Answer axis", "", a, 0)],
        steps: [
          "The spectacle powers of the two principal meridians are S = " + signed(s) + " D at " + a + "°, and S + C = " + signed(r.m2) + " D at " + r.a2 + "°.",
          "Convert BVD to metres: " + d + " mm = " + fixed(d / 1000, 3) + " m.",
          "Apply F′ = F / (1 − dF) separately: " + signed(r.m1) + " / (1 − " + fixed(d/1000,3) + " × (" + signed(r.m1) + ")) = " + signed(r.v1,4) + " D; the other meridian becomes " + signed(r.v2,4) + " D.",
          "Reconstruct the prescription: sphere = " + signed(r.raw.s,4) + " D; cylinder = " + signed(r.v2,4) + " − (" + signed(r.v1,4) + ") = " + signed(r.raw.c,4) + " D. The axis is unchanged.",
          "Round each final power to the nearest quarter dioptre: " + signed(r.rounded.s) + " / " + signed(r.rounded.c) + " × " + a + "."
        ]
      };
    } else if (type === "cornea") {
      // Alternate between the two conversion directions.
      const reverse = previous ? previous.direction === "forward" : Math.random() < 0.5;
      if (reverse) {
        const d = integer(2, 16) / 4, mm = rounded(math.dToK(d));
        q = {direction: "reverse", prompt: "An eye has approximately " + fixed(d) + " D of corneal astigmatism. What difference in the two corneal radii would you expect?",
          instruction: "Use the calculator’s approximate rule of thumb. Give the positive difference in millimetres, to two decimal places.",
          fields: [field("Answer difference in radii", "mm", mm)],
          steps: ["A 0.10 mm difference corresponds to approximately 0.50 D, so 1 D corresponds to approximately 0.20 mm.",
            "Convert dioptres to millimetres by dividing by 5: " + fixed(d) + " ÷ 5 = " + fixed(mm) + " mm.",
            "This is a magnitude and an approximation, not an exact keratometric conversion."]};
      } else {
        const k1 = integer(760, 820) / 100, diff = integer(2, 16) * 0.05, k2 = rounded(k1 - diff);
        const dd = rounded(k1 - k2), mag = rounded(math.kToD(dd));
        q = {direction: "forward", prompt: "The two principal corneal radii are " + fixed(k1) + " mm and " + fixed(k2) + " mm. Estimate the magnitude of corneal astigmatism.",
          instruction: "Use the calculator’s approximate rule of thumb. Give the positive cylinder magnitude in dioptres, to two decimal places.",
          fields: [field("Answer cylinder magnitude", "D", mag)],
          steps: ["Find the absolute difference in radii: " + fixed(k1) + " − " + fixed(k2) + " = " + fixed(dd) + " mm.",
            "Multiply the difference in millimetres by 5: " + fixed(dd) + " × 5 = " + fixed(mag) + " D.",
            "Give the magnitude (positive), not a signed refractive cylinder. This is a rule of thumb, not an exact conversion."]};
      }
    } else if (type === "axial") {
      const age = integer(8, 12), sex = integer(0, 1), k1 = integer(760, 810) / 100, k2 = rounded(k1 - integer(1, 5) / 20);
      const s = -integer(3, 20) / 4, c = -integer(0, 6) / 4;
      const r = math.axialLength(age, sex, k1, k2, s, c), length = rounded(r.length);
      q = {
        prompt: "A " + age + "-year-old " + (sex ? "girl" : "boy") + " has anterior corneal radii of " + fixed(k1) + " mm and " + fixed(k2) + " mm. Cycloplegic refraction: sphere " + signed(s) + " D, cylinder " + signed(c) + " D. Estimate axial length using the 2024 model.",
        instruction: "Enter the estimated axial length in millimetres to two decimal places. Keep full precision until you round the final result.",
        fields: [field("Answer axial length", "mm", length)],
        steps: [
          "Mean anterior corneal radius k = (" + fixed(k1) + " + " + fixed(k2) + ") ÷ 2 = " + fixed(r.k,3) + " mm.",
          "Cycloplegic spherical equivalent S = sphere + cylinder/2 = " + signed(s) + " + (" + signed(c) + " ÷ 2) = " + signed(r.ser,3) + " D.",
          "Age y = " + age + "; sex code g = " + sex + " (" + (sex ? "female" : "male") + ").",
          "Substitute into the model: A = 1 / (0.19992/" + fixed(r.k,3) + " + 0.00068 × (" + signed(r.ser,3) + ") − 0.00005 × " + age + " + 0.00043 × " + sex + " + 0.01690).",
          "The denominator is approximately " + fixed(r.reciprocal,8) + "; its reciprocal is " + fixed(length) + " mm to 2 d.p. This is a model estimate, not a measured axial length."
        ]
      };
    } else throw new Error("Unknown practice topic");
    return q;
  }
  function check(q, answers) {
    return q.fields.map((f, i) => {
      const n = math.parse(answers[i]);
      return {valid: n !== null && Number.isFinite(n), correct: n !== null && Number.isFinite(n) && Math.abs(n - f.expected) < 1e-8};
    });
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = {question, check}; return; }
  const panel = document.querySelector("[data-practice]");
  if (!panel) return;
  const form = panel.querySelector("form"), prompt = panel.querySelector(".practice-prompt"), instruction = panel.querySelector(".practice-instructions");
  const fields = panel.querySelector(".practice-fields"), feedback = panel.querySelector(".practice-feedback"), next = panel.querySelector(".practice-next");
  let q, inputs = [];
  function start() {
    const last = q;
    do { q = question(panel.dataset.practice, last); } while (last && q.prompt === last.prompt);
    prompt.textContent = q.prompt;
    instruction.textContent = q.instruction;
    feedback.replaceChildren(); feedback.hidden = true; feedback.className = "practice-feedback";
    fields.replaceChildren();
    inputs = q.fields.map((f, i) => {
      const label = document.createElement("label");
      label.htmlFor = "practice-answer-" + i;
      label.textContent = f.label + (f.unit ? " (" + f.unit + ")" : "");
      const input = document.createElement("input");
      input.id = label.htmlFor; input.type = "text"; input.inputMode = f.sign ? "text" : f.dp === 0 ? "numeric" : "decimal";
      input.autocomplete = "off"; input.spellcheck = false; input.required = true;
      label.append(input); fields.append(label);
      return input;
    });
    form.hidden = false; next.hidden = false;
  }
  panel.addEventListener("toggle", () => { if (panel.open && !q) start(); });
  next.addEventListener("click", () => { start(); inputs[0].focus(); });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const results = check(q, inputs.map(i => i.value));
    inputs.forEach((input, i) => input.setAttribute("aria-invalid", String(!results[i].valid)));
    feedback.replaceChildren(); feedback.hidden = false;
    if (results.some(r => !r.valid)) {
      feedback.className = "practice-feedback incorrect";
      feedback.textContent = "Please enter a number in every answer field before checking.";
      inputs[results.findIndex(r => !r.valid)].focus();
      return;
    }
    const allCorrect = results.every(r => r.correct);
    feedback.className = "practice-feedback " + (allCorrect ? "correct" : "incorrect");
    const heading = document.createElement("h3");
    heading.textContent = allCorrect ? "Correct!" : "Not quite — review your answer";
    feedback.append(heading);
    const marks = document.createElement("ul");
    q.fields.forEach((f, i) => {
      const li = document.createElement("li");
      li.textContent = f.label.replace(/^Answer /, "") + ": " + (results[i].correct ? "correct" : "you entered " + inputs[i].value + "; expected " + f.display) + ".";
      marks.append(li);
    });
    feedback.append(marks);
    const worked = document.createElement("h4"); worked.textContent = "Worked solution";
    const steps = document.createElement("ol");
    q.steps.forEach(step => { const li = document.createElement("li"); li.textContent = step; steps.append(li); });
    feedback.append(worked, steps);
  });
  if (panel.open) start();
})();
