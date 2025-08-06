
Running 1 test using 1 worker

[1A[2K[1/1] [chromium] › tests/examplePO.spec.js:11:6 › Cart
[1A[2K[chromium] › tests/examplePO.spec.js:11:6 › Cart
[33mtrue[39m

[1A[2K  1) [chromium] › tests/examplePO.spec.js:11:6 › Cart ──────────────────────────────────────────────

    ReferenceError: email is not defined

       at ../pageobjects/CheckoutPage.js:36

      34 | }
      35 |   }
    > 36 | await expect ( this.nameLabel).toHaveText(email);
         |                                           ^
      37 | await this.submitButton.click();
      38 |     }
      39 |
        at CheckoutPage.placeOrder (/workspaces/codespaces-blank/pageobjects/CheckoutPage.js:36:43)
        at /workspaces/codespaces-blank/tests/examplePO.spec.js:29:3

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-results/examplePO-Cart-chromium/test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-results/examplePO-Cart-chromium/error-context.md

    attachment #3: trace (application/zip) ─────────────────────────────────────────────────────────
    test-results/examplePO-Cart-chromium/trace.zip
    Usage:

        npx playwright show-trace test-results/examplePO-Cart-chromium/trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────


[1A[2K  1 failed
    [chromium] › tests/examplePO.spec.js:11:6 › Cart ───────────────────────────────────────────────

[36m  Serving HTML report at http://localhost:9323. Press Ctrl+C to quit.[39m
