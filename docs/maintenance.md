# Root site operations / v1.7

Keep Naver HTML verification file and meta tag. Root homepage shares project CSS and analytics version 1.7, consent key and GA4 property. Root sitemap.xml is a sitemap index referencing sitemap-root.xml and the project sitemap directly. New calculator URLs therefore flow into the submitted root index without editing it. Project sitemap generation: node scripts/sitemap.mjs --write in eojjeoda-tools; CI rejects stale lists. Update root navigation and shared asset version when adding calculators or changing assets. Run node tests/root-seo.test.mjs. Pages remains branch deployment in parallel with tests. No changes to gpt-kis.

## v1.8

Root navigation now includes salary calculator. Shared analytics/CSS v1.8; existing consent and cookie prefix preserved. Sitemap index unchanged, automatically references the project sitemap with new URL. Naver verification retained.

## v1.9

Root navigation includes national scholarship calculator. Shared analytics/CSS v1.9; consent and cookie prefix unchanged. Sitemap index and Naver ownership verification preserved.
