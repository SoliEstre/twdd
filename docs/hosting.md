# Hosting policy

The introduction site is a static, host-neutral directory under `site/`. GitHub Pages is the first host because it keeps source, validation, and deployment visible in one public repository.

- Canonical site: `https://soliestre.github.io/twdd/`
- Korean route: `https://soliestre.github.io/twdd/ko/`
- Deployment source: `.github/workflows/pages.yml`
- Published directory: `site/`

No GitHub-specific runtime API is required by the site. It can move to another static host without rewriting the content model. A migration should preserve canonical URLs or redirects, English/Korean routes, AI discovery files, and deployment verification.

[한국어](ko/hosting.md)
