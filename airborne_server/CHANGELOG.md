# Changelog
All notable changes to this project will be documented in this file. See [conventional commits](https://www.conventionalcommits.org/) for commit guidelines.

- - -
## airborne_server-v0.26.0 - 2026-12-09
#### Features
- versioned file sets - (04dd6c2) - sandeep.s

- - -

## airborne_server-v0.25.1 - 2026-12-02
#### Bug Fixes
- **(local)** provision Keycloak email claims for local identity - (b50b794) - Shiva Nandan

- - -

## airborne_server-v0.25.0 - 2026-11-09
#### Bug Fixes
- **(local)** configure LocalStack bucket CORS and loopback path-style S3 - (cb04eed) - Shiva Nandan
#### Features
- **(web)** add cached OTA loader and CORS for release requests - (748a58f) - Shiva Nandan

- - -

## airborne_server-v0.24.0 - 2026-10-12
#### Features
- use juspay diesel - (8871692) - yuvrajjsingh0

- - -

## airborne_server-v0.23.2 - 2026-09-02
#### Bug Fixes
- use superposition bearer token - (a2b0be2) - yuvrajjsingh0

- - -

## airborne_server-v0.23.1 - 2026-08-13
#### Bug Fixes
- check for bundled paths - (369fcb3) - Yash Raput

- - -

## airborne_server-v0.23.0 - 2026-07-14
#### Features
- include file size in rc - (6a97b2b) - yuvrajjsingh0

- - -

## airborne_server-v0.22.0 - 2026-07-07
#### Features
- airborne documentation end-to-end - (b895096) - yuvrajjsingh0

- - -

## airborne_server-v0.21.0 - 2026-07-02
#### Features
- use redis for storing pkce/nonce for authentication requests - (1621cc0) - yuvrajjsingh0

- - -

## airborne_server-v0.20.2 - 2026-07-02
#### Bug Fixes
- Bulk file query - (4d6be91) - yuvrajjsingh0

- - -

## airborne_server-v0.20.1 - 2026-07-02
#### Bug Fixes
- advisory lock and invalidate casbin cache after migration - (7ac872a) - yuvrajjsingh0
- keycloak migration advisory locks - (b038dd4) - yuvrajjsingh0

- - -

## airborne_server-v0.20.0 - 2026-07-02
#### Features
- Remote provider - (6c24498) - yuvrajjsingh0
- Use superposition provider for serving release - (667d3f4) - yuvrajjsingh0
#### Miscellaneous Chores
- remove dead and deprecated code failing lint checks - (e98960f) - yuvrajjsingh0

- - -

## airborne_server-v0.19.3 - 2026-06-30
#### Bug Fixes
- backwards compat for builds - (96a603f) - yuvrajjsingh0

- - -

## airborne_server-v0.19.2 - 2026-06-25
#### Bug Fixes
- org, app scopes in roles - (c286161) - yuvrajjsingh0

- - -

## airborne_server-v0.19.1 - 2026-05-29
#### Bug Fixes
- add index_bundle_path delegate method - (2842344) - Yash Rajput

- - -

## airborne_server-v0.19.0 - 2026-05-11
#### Features
- casbin - (1232b11) - yuvrajjsingh0
- migration to OIDC and provider based admin apis - (7463358) - yuvrajjsingh0

- - -

## airborne_server-v0.18.2 - 2026-05-11
#### Bug Fixes
- semver and race conditions - (2be5007) - yuvrajjsingh0

- - -

## airborne_server-v0.18.1 - 2026-05-11
#### Bug Fixes
- app creation flow rollbacks and app, org name validation - (825b29b) - yuvrajjsingh0

- - -

## airborne_server-v0.18.0 - 2026-03-31
#### Features
- upgrade superposition sdk to 0.99.2 - (00a4fe9) - yuvrajjsingh0

- - -

## airborne_server-v0.17.1 - 2026-03-27
#### Bug Fixes
- update ios sdk version - (9805945) - Yash Rajput

- - -

## airborne_server-v0.17.0 - 2026-03-09
#### Features
- use master key for symmetric encryption/decryption of secrets - (5995d62) - yuvrajjsingh0

- - -

## airborne_server-v0.16.0 - 2026-03-09
#### Features
- tags api and file filtering - (63c8a40) - yuvrajjsingh0

- - -

## airborne_server-v0.15.3 - 2026-03-09
#### Bug Fixes
- encode release file url paths - (311c338) - Yash Rajput

- - -

## airborne_server-v0.15.2 - 2026-02-25
#### Bug Fixes
- refactor release creation, edit and clone mode - (c74f3d0) - Yash Rajput

- - -

## airborne_server-v0.15.1 - 2026-02-25
#### Bug Fixes
- Cohort JSONLogic - (d375209) - yuvrajjsingh0

- - -

## airborne_server-v0.15.0 - 2026-02-20
#### Features
- add discard release functionality - (ab7abe4) - Yash Rajput

- - -

## airborne_server-v0.14.3 - 2026-02-20
#### Bug Fixes
- use actual experiment variant IDs for release conclude and revert - (5a343d4) - Yash Rajput
- add getNamespace override in docs - (67bc6f1) - Yash Rajput
#### Documentation
- update SDK integration guides for React Native and Expo - (b937b21) - Yash Rajput

- - -

## airborne_server-v0.14.2 - 2026-01-30
#### Bug Fixes
- push superposition-default-configs.json to final docker image - (ab0d014) - yuvrajjsingh0

- - -

## airborne_server-v0.14.1 - 2026-01-30
#### Bug Fixes
- Build Release Config and force build - (cdd94a3) - yuvrajjsingh0

- - -

## airborne_server-v0.14.0 - 2026-01-12
#### Features
- automatic superposition migrations - (eb24de7) - yuvrajjsingh0

- - -

## airborne_server-v0.13.0 - 2026-01-07
#### Bug Fixes
- add contexts in logging and reduce parallelism in default config creation - (eb96ceb) - yuvrajjsingh0
#### Features
- add detailed logging for token issuance - (40f7311) - Yash Rajput

- - -

## airborne_server-v0.12.4 - 2026-01-07
#### Bug Fixes
- bug fixes in navigation and user access - (8736cd8) - yuvrajjsingh0

- - -

## airborne_server-v0.12.3 - 2026-01-06
#### Bug Fixes
- return 404 in case of app doesn't exist while serving release - (f7dec1f) - yuvrajjsingh0

- - -

## airborne_server-v0.12.2 - 2026-01-06
#### Bug Fixes
- support Google OAuth in personal access token flow - (4737bd0) - Yash Rajput

- - -

## airborne_server-v0.12.1 - 2026-01-06
#### Bug Fixes
- Send Forbidden incase of not having enough access instead of Unauthorized - (4a420c2) - yuvrajjsingh0

- - -

## airborne_server-v0.12.0 - 2026-01-06
#### Features
- Add optional checksum and size fields for file creation - (075c1f4) - Yash Rajput

- - -

## airborne_server-v0.11.2 - 2026-01-05
#### Bug Fixes
- added .git to repository url - (4a35c5a) - Yaswanth

- - -

## airborne_server-v0.11.1 - 2026-01-05
#### Bug Fixes
- removed .git from repository url - (9785bd8) - Yaswanth

- - -

## airborne_server-v0.11.0 - 2025-12-31
#### Features
- Use authenticated superposition - (65f8ba7) - yuvrajjsingh0

- - -

## airborne_server-v0.10.6 - 2025-12-24
#### Bug Fixes
- android artifact path - (6c1f553) - yuvrajjsingh0

- - -

## airborne_server-v0.10.5 - 2025-12-18
#### Bug Fixes
- Cohort dimension weight - (978b295) - yuvrajjsingh0

- - -

## airborne_server-v0.10.4 - 2025-12-12
#### Bug Fixes
- CVE-2025-55184 and CVE-2025-55183 - (1cf6c67) - yuvrajjsingh0

- - -

## airborne_server-v0.10.3 - 2025-11-28
#### Bug Fixes
- Updated ubuntu image from 24.04 to 25.10 to fix CVE-2025-8941 - (111ebab) - yuvrajjsingh0

- - -

## airborne_server-v0.10.2 - 2025-11-27
#### Bug Fixes
- CVE issues in built image - (9a3de2d) - yuvrajjsingh0

- - -

## airborne_server-v0.10.1 - 2025-11-19
#### Bug Fixes
- docs react package.json - (5f3e96d) - ayush.jain@juspay.in

- - -

## airborne_server-v0.10.0 - 2025-11-18
#### Bug Fixes
- error type in Org->App->User and added custom Result type - (990ba7c) - yuvrajjsingh0
#### Build system
- **(deps)** bump prismjs and react-syntax-highlighter - (582035e) - dependabot[bot]
- **(deps)** bump vite in /airborne_server/docs_react - (fff3ad2) - dependabot[bot]
#### Features
- add pagination to list packages and releases - (760909b) - Yash Rajput

- - -

## airborne_server-v0.9.0 - 2025-11-05
#### Features
- add super admin role support and ownership transfer in organisations - (401252d) - Yash Rajput

- - -

## airborne_server-v0.8.1 - 2025-11-04
#### Bug Fixes
- correct build version ordering using semver SQL functions - (a8cde24) - Yash Rajput

- - -

## airborne_server-v0.8.0 - 2025-10-28
#### Bug Fixes
- File download only when 2xx and unify download logic - (cd79b13) - yuvrajjsingh0
- username not present for google auth users - (0c50dfc) - Yash Rajput
#### Features
- inject gsa to aws using kms - (ab1724a) - yuvrajjsingh0

- - -

## airborne_server-v0.7.1 - 2025-10-22
#### Bug Fixes
- run db migrations under flag - (1d1beaf) - yuvrajjsingh0

- - -

## airborne_server-v0.7.0 - 2025-10-17
#### Features
- PICAF-30659: replace - with . in android manifest - (e5bb848) - george.james

- - -

## airborne_server-v0.6.1 - 2025-10-17
#### Bug Fixes
- not using aws endpoint since it is a reserved env - (e42a681) - george.james

- - -

## airborne_server-v0.6.0 - 2025-10-16
#### Bug Fixes
- aar content and structure fix - (c47ad68) - george.james
#### Features
- added airborne cli - (545c8a7) - yash.rajput.001
- make tag optional for files and packages - (dc88a99) - yash.rajput.001
- add access token authentication using client_id and client_secret - (9687906) - yash.rajput.001

- - -

## airborne_server-v0.5.1 - 2025-10-11
#### Bug Fixes
- Added android support for build generation - (9da7ce0) - george.james

- - -

## airborne_server-v0.5.0 - 2025-10-08
#### Features
- Added support to build zip files for iOS - (155c8f8) - george.james

- - -

## airborne_server-v0.4.2 - 2025-10-07
#### Bug Fixes
- add v2 release route - (8e73c36) - yuvrajjsingh0

- - -

## airborne_server-v0.4.1 - 2025-10-04
#### Bug Fixes
- node module dependancies corrected for npmjs - (0bb90db) - george.james

- - -

## airborne_server-v0.4.0 - 2025-10-04
#### Features
- diallow parallel releases in same dimensions - (88a4e99) - yuvrajjsingh0
- Support for Cohort dimensions - (0b34748) - yuvrajjsingh0

- - -

## airborne_server-v0.3.0 - 2025-10-03
#### Build system
- **(deps)** bump vite in /airborne_server/docs_react - (2cab12c) - dependabot[bot]
#### Features
- Application default config and auto population in release creation - (c11cc64) - yuvrajjsingh0
- add reveret and edit release - (881644f) - yash.rajput.001

- - -

## airborne_server-v0.2.0 - 2025-10-03
#### Features
- implemented user management - (a29091a) - yash.rajput.001

- - -

## airborne_server-v0.1.0 - 2025-10-01
#### Bug Fixes
- Respect toss from application for release - (1ca7fe9) - george.james
- update bundles in background using airborne - (71ea78c) - Yaswanth
#### Features
- offload blocking code to threadpool + implement tracing - (c1887e8) - yuvrajjsingh0
#### Miscellaneous Chores
- fix rebase misses - (ea91dd3) - ayush.jain@juspay.in
#### Refactoring
- Rename server to airborne_server - (3ff65b6) - ayush.jain@juspay.in

- - -

Changelog generated by [cocogitto](https://github.com/cocogitto/cocogitto).