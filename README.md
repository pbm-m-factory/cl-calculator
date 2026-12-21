# CL Calculator v0.6.0-beta.1

A standalone, browser-based educational calculator based on Philip Morgan's Google Sheet.

## Test locally
Unzip the package and double-click `index.html`. No installation, accounts, network or server required. The calculator opens with the original worksheet examples. Clear and Load example buttons are provided.

## Publish via GitHub Pages
1. Create a repository under your GitHub account, e.g. `cl-calculator`. If using GitHub Free, choose a public repository only if you are comfortable making its code public. Private repositories require an eligible plan for Pages.
2. Upload the contents of this folder to the repository root (including index.html, corneal-astigmatism.html, axial-length.html, styles.css, calculations.js, app.js, axial-length.js and the Optometry Manchester PNG assets, manifest.webmanifest, pwa.js, sw.js, .nojekyll and the PNG icons). The README is useful for maintenance.
3. In the repository, select Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
4. After deployment, use the published Pages URL shown in Settings, e.g. https://pbm-m-factory.github.io/cl-calculator/.
5. Test on actual teaching devices before distributing the URL.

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
This is v0.6.0-beta.1, a testable educational prototype. No patient information is stored or transmitted by the calculator. Hosting providers may record ordinary web-server access information. The calculator has no runtime network dependencies. Open Sans fonts are bundled locally with their Apache 2.0 licence. The visual style follows the publicly stated University of Manchester core colours and web typography recommendations; this is not an official University brand approval. The hosted app includes a web app manifest and service worker that precaches the five calculator pages, scripts, styles and icons. Local unzipped files work offline but are not installable as a PWA. Use HTTPS (e.g. GitHub Pages) to install, and open once online before testing offline. The app updates after all open app tabs/windows close. Bump the cache version in sw.js on subsequent releases. The calculator is not a lens availability or clinical decision engine. Independent clinical validation is required before clinical use.

## Test yourself

Each calculator includes optional, randomly generated practice questions with numeric answer checking and worked solutions. All practice runs locally, including offline; no answers are stored or transmitted.

Load example generates a new synthetic teaching case on each press within conservative input ranges; the two corneal conversions use separate examples. Ranges are not clinical reference limits. The initial worksheet examples remain unchanged.

## Rigid lens simulator

The fourth module integrates Rigid Lens Simulator v0.3.1. It preserves the original model and 3D geometry, comparison, optical estimates and practice tools. The teaching model is not a validated clinical fitting predictor. The simulator is self-contained; its runtime works offline with the calculator service worker. The links to external references require an internet connection.

## Soft toric lens simulator (v0.6.0 beta)

Session 05 companion: compare the ocular refraction and a labelled soft toric lens power in the corneal plane. Use the rotation slider, observe the lens axis and independent illustrative scribe mark, view the predicted residual over-refraction and explore axis compensation. Includes a live residual-cylinder plot, power-vector workings and random practice cases. Positive rotation is anticlockwise as seen by the examiner. The vector difference is target minus on-eye lens using M = S + C/2, J0 = −C/2 cos(2a), J45 = −C/2 sin(2a); results are reconstructed in minus-cylinder notation. For matched cylinders the residual magnitude is 2|C||sin(theta)|. Source: Thibos, Wheeler and Horner (1997), Power vectors, Optom Vis Sci 74:367–375. The model assumes thin lenses at the same plane and stable observed rotation; it does not predict lens fit, visual acuity, clinical outcomes, or brand availability. No intermediate rounding. Test with `node tests/toric.test.js`.
