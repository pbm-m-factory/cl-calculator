# Contact Lens Calculator v0.9.7

A standalone, browser-based educational calculator based on Philip Morgan's Google Sheet.

## v0.9.7 release

Rigid lens simulator: both corneal radius sliders now share the 6.50–9.00 mm range and 0.05 mm increment, preserving flat radius ≥ steep radius. Equal radii align visually and produce zero central tear-lens cylinder.

## v0.9.6 release

One vertex-distance animation now accepts a user-entered spectacle lens power at 10 mm (−15 to +15 D, including plano). The eye model automatically matches the starting correction. The existing three readouts, 36-second sequence and manual controls remain.

## v0.9.5 review

Both vertex-distance animations now have three readouts in one row: Lens power, Vertex distance and Focal point. Removed the Power for clear focus readout. Optical model, timing and controls are unchanged.

## v0.9.4 release

- Ocular refraction: two independently playable vertex-distance animations (±10 D at 10 mm), showing a move to 15 mm, power correction, movement to the corneal plane, and final power correction. Ray geometry uses a relaxed paraxial reduced eye; an 8× retinal inset makes the focal shift visible.
- Both editions cache the new teaching module for offline use.

## v0.9.3 release
The soft-lens draping animation includes a fixed, synchronised 8× magnified corneoscleral junction inset. The highlighted region and inset share the same geometry and animation progress; the narrow layout places the main view below the inset. The original schematic model is unchanged.

## Test locally
Unzip the package and open `index.html` for Manchester or `iacle/index.html` for IACLE. Both include all seven modules. No server or installation required for local use.

## Shared development
- Source of truth: the root calculator pages and shared JavaScript/CSS. The `iacle/` pages are generated outputs: make functional edits in the root pages, then run `python3 build-editions.py`.
- `editions.json` lists modules and sponsor tiers. Each edition's enabled list is independent; use "all" or a list of filenames beginning with index.html. This controls module visibility, not private access control. IACLE generated pages are removed when disabled. Manchester canonical pages remain available by direct URL.
- IACLE-specific visual overrides and assets live in `iacle-assets/`. Both editions have separately scoped web app manifests/service workers and share scientific calculation code.
- Run `python3 test-editions.py`, `node toric-drag.test.js`, `node sag.test.js`, `node oxygen.test.js`, and `node toric.test.js` before release. Verify mobile, desktop and installed/offline operation in an actual browser.
- Keep the stable version on main. Develop on a feature branch; after approval, review and merge, tag the approved version and deploy GitHub Pages. Edition URLs: https://pbm-m-factory.github.io/cl-calculator/ and https://pbm-m-factory.github.io/cl-calculator/iacle/.

## Branding and attribution
The neutral footer credits PB Morgan in both editions; this is not a determination of copyright or ownership.

The IACLE logo uses the December 2026 supplied artwork, and the sponsor panel uses original logo artwork cropped from the 2027 IACLE sponsorship brochure, page 5. Silver: Alcon, CooperVision, Johnson & Johnson, Bausch + Lomb. Bronze: Menicon, Ophtecs, SEED. The panel reflects the brochure, rather than independent verification of partner renewals. The skin uses a digital approximation of IACLE blue, with a darker accessible control colour. Open Sans is retained instead of bundling the licensed brand typeface. Scientific plot colours remain consistent across editions.

## IACLE language preview

The IACLE edition uses a language selector (English, Spanish, Indonesian, simplified Chinese, Korean and Japanese). Navigation, selected interface labels and About IACLE are translated. Scientific explanatory text, dynamic questions and diagrams are only partly translated: this is an explicitly labelled translation prototype, not a fully localised release. The working language is remembered and can be shared in the URL with lang=es, id, zh-Hans, ko or ja. English scientific code and values are unchanged.

## Branded lens examples

Only use named products from the IACLE sponsor list in both editions. Current examples: Menicon Ledaperm, Bausch + Lomb Maxim and Quantum, and CooperVision MiSight. Study names such as CYPRESS are research provenance, not branded lens recommendations. Named rigid-lens models remain teaching approximations.

## Calculation details
- Source: original teaching worksheet, tabs "Calculating ocular refraction" and "DIfference in Ks <-> Corneal astigmatism".
- BVD is entered in mm, converted internally to metres.
- Axis meridian power = sphere; perpendicular meridian = sphere + cylinder. Apply F' = F/(1 − dF) to both individually; reconstructed sphere = corrected axis meridian, cylinder = difference. Axis unchanged for nonzero cylinder. Intermediate meridian labels are corrected from the source. Both plus- and minus-cylinder notation supported without automatic transposition.
- Sphere and cylinder independently rounded to nearest 0.25 D, matching the source sheet's ROUND convention (halves away from zero).
- An axis is unnecessary for a spherical result and is omitted when rounded cylinder equals zero. For a purely spherical input the intermediate meridians are equivalent.
- K conversion uses the source's rule-of-thumb magnitude: D ≈ mm × 5 and mm ≈ D ÷ 5, not exact keratometry. The corneal axis note is qualified because refractive astigmatism does not always match anterior corneal astigmatism.
- Original examples: −10.25 / −0.75 × 2 at 10 mm → −9.30 / −0.61 × 2 (display precision); rounded −9.25 / −0.50 × 2. 0.15 mm → 0.75 D; 2.00 D → 0.40 mm.

## Axial length estimation
The third calculator uses the **Academy 2024 model** (Morgan PB, McCullough SJ, Saunders KJ, McParland M. Performance of an axial length equation derived from standard optometric and demographic measures).
Verified against Philip Morgan's presentation "Axial length update", slide 31, with study limits and cycloplegic input definition from slide 29. A = 1/(0.19992/k + 0.00068S − 0.00005y + 0.00043g + 0.01690), where k is mean anterior corneal radius in mm, S is cycloplegic spherical equivalent in D, y is age in years, and g is 1 female or 0 male. The app calculates k and S from both K radii and spherocylindrical refraction. Example: age 10, male, K1 7.90 and K2 7.70 mm, sphere −3.00 and cylinder −0.50 D gives 25.11 mm. Reported limits of agreement are ±0.69 mm (MiSight dataset) and ±0.81 mm (CYPRESS dataset); these are not personalised prediction intervals. The model was developed in juvenile myopes, and is not suitable for monitoring individual axial length changes. A conservative input check rejects K radii outside 4–12 mm to help prevent unit-entry errors; this is not the model's published validation range. An extrapolation warning is shown for age outside approximately 6–15 years or non-myopic SER.
 
## Automated calculation tests
The downloadable v0.2 development package includes automated calculation and PWA checks. This public repository contains the deployable runtime files.

## Scope
This is v0.9.7, a testable educational prototype. No patient information is stored or transmitted by the calculator. Hosting providers may record ordinary web-server access information. The calculator has no runtime network dependencies. Open Sans fonts are bundled locally with their Apache 2.0 licence. The visual style follows the publicly stated University of Manchester core colours and web typography recommendations; this is not an official University brand approval. The hosted app includes a web app manifest and service worker that precaches the seven calculator pages, scripts, styles and icons. Local unzipped files work offline but are not installable as a PWA. Use HTTPS (e.g. GitHub Pages) to install, and open once online before testing offline. The app updates after all open app tabs/windows close. Bump the cache version in sw.js on subsequent releases. The calculator is not a lens availability or clinical decision engine. Independent clinical validation is required before clinical use.

## Test yourself

Each calculator includes optional, randomly generated practice questions with numeric answer checking and worked solutions. All practice runs locally, including offline; no answers are stored or transmitted.

Load example generates a new synthetic teaching case on each press within conservative input ranges; the two corneal conversions use separate examples. Ranges are not clinical reference limits. The initial worksheet examples remain unchanged.

## Rigid lens simulator

The fourth module integrates Rigid Lens Simulator v0.3.1. It preserves the original model and 3D geometry, comparison, optical estimates and practice tools. The teaching model is not a validated clinical fitting predictor. The simulator is self-contained; its runtime works offline with the calculator service worker. The links to external references require an internet connection.

## Soft toric lens simulator (v0.6.0)

Session 05 companion: compare the ocular refraction and a labelled soft toric lens power in the corneal plane. Use the rotation slider, observe the lens axis and independent illustrative scribe mark, view the predicted residual over-refraction and explore axis compensation. Includes a live residual-cylinder plot, power-vector workings and random practice cases. Positive rotation is anticlockwise as seen by the examiner. The vector difference is target minus on-eye lens using M = S + C/2, J0 = −C/2 cos(2a), J45 = −C/2 sin(2a); results are reconstructed in minus-cylinder notation. For matched cylinders the residual magnitude is 2|C||sin(theta)|. Source: Thibos, Wheeler and Horner (1997), Power vectors, Optom Vis Sci 74:367–375. The model assumes thin lenses at the same plane and stable observed rotation; it does not predict lens fit, visual acuity, clinical outcomes, or brand availability. No intermediate rounding. Test with `node toric.test.js`.

## Oxygen permeability and transmissibility (v0.7.0; Dk estimator added in v0.9.0)

Teaching companion to Sessions 03 and 07. Compare two lenses with different material Dk and thickness, using traditional units: Dk/t = 100 × Dk / thickness in micrometres. Includes equal-Dk, equal-thickness and equal-Dk/t examples, an idealised spherical optic-zone thickness model and local Dk/t profile across the optic zone. The paraxial thickness difference across an optic zone of radius R in mm is |F|R²/[2(n−1)] micrometres; the selected minimum thickness is at the centre for minus lenses and the outer optic zone for plus lenses. This is not measured or branded lens geometry, and does not predict oxygen delivery, hypoxia, safe wearing time or fitting. Reference: Importance of contact lens power and thickness in oxygen transmissibility (Contact Lens and Anterior Eye, 2015), https://www.sciencedirect.com/science/article/abs/pii/S1367048414003440. Run numerical tests with `node oxygen.test.js` and `node toric.test.js`.

Conventional hydrogel Dk is estimated as 1.67 × exp(0.0397 × W), where W is water content in percentage points. Morgan PB, Efron N. The oxygen performance of contemporary hydrogel contact lenses. Contact Lens and Anterior Eye. 1998;21(1):3–6. The exponential base e was missing in the printed equation. Study range 38–70% water content at 35°C; outside this range is extrapolation. Not applicable to silicone hydrogels.

## Soft lens sagittal geometry (v0.8.0)

Session 04 companion, with an idealised axisymmetric cornea, tangent continuation beyond the limbus and two theoretical lens back surfaces. Compare BOZR, total diameter and eccentricity; plot apex-aligned geometry at equal horizontal and vertical scales. Calculate lens and ocular sag at each lens diameter and compare both lenses at a shared chord. The rationalised conic equation is s = x² / [r + √(r² − (1 − e²)x²)] where x is half chord, r apical radius and e eccentricity. The scleral continuation is illustrative, and each lens is a single conic, not a commercial product specification. No prediction of on-eye deformation, clearance, centration, movement, tightness or suitability is made. Includes worked examples and random practice. Teaching references: Young (1992), https://doi.org/10.1016/0141-7037(92)80031-T and https://www.sciencedirect.com/science/article/pii/S1367048422002028. Run `node sag.test.js`, `node oxygen.test.js` and `node toric.test.js`.

## v0.9.0
Both editions use the full Contact Lens Calculator title and neutral developer credit. The toric simulator supports direct mouse, touch or pen rotation by dragging around the centre of the eye diagram; the existing slider and buttons remain in sync.
