# SAFOZi Changelog

Notable changes to this project are documented here. This changelog follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Add release notes under `[Unreleased]`. To prepare and publish a release, run
`npm run release -- patch`, `minor`, or `major` from a clean Git branch. The
script runs the project checks and build, updates the package version and
changelog, then commits, tags, and pushes the release to trigger deployment.

## [Unreleased]

## [1.0.1] - 2026-12-09

### Fixed

- Contentful adapter now asks the space which locales it has and picks the matching one.

## [1.0.0] - 2026-12-09

### Added

- Tailwind CSS v4 integration and an Astro type-check command.

### Fixed

- Netlify build and deploy paths now use Astro's `dist/` output.
- Replaced starter changelog placeholders and unrelated OptyLab references.

