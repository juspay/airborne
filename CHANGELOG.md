# Changelog
All notable changes to this project will be documented in this file. See [conventional commits](https://www.conventionalcommits.org/) for commit guidelines.

- - -
## v0.52.3 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.10.1
### Global changes

- - -

## v0.52.2 - 1970-01-01
### Package updates
- airborne_sdk_android bumped to airborne_sdk_android-v0.4.3
### Global changes

- - -

## v0.52.1 - 2026-12-10
### Package updates
- airborne_sdk_android bumped to airborne_sdk_android-v0.4.2
### Global changes
#### Continuous Integration
- install the Rust toolchain with rustup - (51f4890) - Yaswanth

- - -

## v0.52.0 - 2026-12-09
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.16.0
- airborne_core_cli bumped to airborne_core_cli-v0.5.0
- airborne_server bumped to airborne_server-v0.26.0
- airborne_server_clients bumped to airborne_server_clients-v0.5.0
- smithy bumped to smithy-v0.7.0
### Global changes
#### Continuous Integration
- scope GITHUB_TOKEN permissions per job - (18d2ab3) - Sandeep S J
- pass expressions to run steps via env - (4c97c66) - Sandeep S J
- stop persisting checkout credentials - (7fa421f) - Sandeep S J
- scope release GitHub App token to contents:write - (4719a0e) - Sandeep S J
- keep the Maven signing key out of GITHUB_ENV - (f28a73d) - Sandeep S J
- install dashboard deps from the lockfile - (69a6879) - Sandeep S J
- create the draft release with gh instead of action-gh-release - (efc7593) - Sandeep S J
- pin action dependencies with actions.lock - (f8cd34c) - Sandeep S J
- pin actions inline by commit SHA instead of actions.lock - (ce444e8) - Sandeep S J
- drop the dependabot config - (c5ad960) - Sandeep S J
- remove the no-op release job - (5009ce4) - Sandeep S J
#### Features
- versioned file sets - (04dd6c2) - sandeep.s

- - -

## v0.51.2 - 1970-01-01
### Package updates
- airborne_sdk_android bumped to airborne_sdk_android-v0.4.1
### Global changes

- - -

## v0.51.1 - 2026-12-02
### Package updates
- airborne_server bumped to airborne_server-v0.25.1
### Global changes
#### Bug Fixes
- **(local)** provision Keycloak email claims for local identity - (b50b794) - Shiva Nandan

- - -

## v0.51.0 - 2026-11-18
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.10.0
### Global changes
#### Features
- **(ios)** add configurable identifier and storage prefixes, remove hardcoded Juspay references - (fe3a768) - Balaganesh S

- - -

## v0.50.0 - 1970-01-01
### Package updates
- airborne_sdk_android bumped to airborne_sdk_android-v0.4.0
### Global changes

- - -

## v0.49.1 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.15.2
### Global changes

- - -

## v0.49.0 - 2026-11-09
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.5.0
- airborne_server bumped to airborne_server-v0.25.0
- airborne_cli bumped to airborne_cli-v0.5.0
### Global changes
#### Bug Fixes
- **(local)** configure LocalStack bucket CORS and loopback path-style S3 - (cb04eed) - Shiva Nandan
#### Features
- **(cli)** publish web OTA bundles - (98fee4c) - Shiva Nandan
- **(web)** add cached OTA loader and CORS for release requests - (748a58f) - Shiva Nandan

- - -

## v0.48.1 - 2026-11-09
### Package updates
- airborne_cli bumped to airborne_cli-v0.4.1
### Global changes
#### Documentation
- **(cli)** show --release-config-timeout for update-local-release-config - (fae2f45) - Yaswanth

- - -

## v0.48.0 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.4.0
### Global changes

- - -

## v0.47.0 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.9.0
### Global changes

- - -

## v0.46.0 - 2026-11-05
### Package updates
- airborne_sdk_android bumped to airborne_sdk_android-v0.3.0
### Global changes
#### Bug Fixes
- **(android)** review fixes for the Bitbucket sync - (7ef1c78) - Shiva Nandan V
- **(android)** publish io.juspay:airborne with the release version - (144b53f) - Yaswanth
- push release commits with the hyper-sdk-app token - (41c5535) - Yaswanth
- run releases on push to main - (18df67c) - Yaswanth
#### Features
- **(android)** sync airborne SDK with Bitbucket in.juspay:airborne 2.2.9-rc.18 - (f8aa693) - Shiva Nandan V

- - -

## v0.45.0 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.8.0
### Global changes

- - -

## v0.44.0 - 2026-10-12
### Package updates
- airborne_server bumped to airborne_server-v0.24.0
### Global changes
#### Bug Fixes
- CI - (e7ca8c0) - yuvrajjsingh0
#### Features
- use juspay diesel - (8871692) - yuvrajjsingh0

- - -

## v0.43.4 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.7.2
### Global changes

- - -

## v0.43.3 - 2026-09-11
### Package updates
- airborne_core_cli bumped to airborne_core_cli-v0.4.1
- airborne_server_clients bumped to airborne_server_clients-v0.4.1
### Global changes
#### Bug Fixes
- default list options to empty array when omitted - (682050c) - Yash Rajput

- - -

## v0.43.2 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.10
### Global changes

- - -

## v0.43.1 - 2026-09-02
### Package updates
- airborne_server bumped to airborne_server-v0.23.2
### Global changes
#### Bug Fixes
- use superposition bearer token - (a2b0be2) - yuvrajjsingh0

- - -

## v0.43.0 - 2026-08-18
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.15.1
### Global changes
#### Bug Fixes
- docs nav - (8bdbc71) - yuvrajjsingh0
#### Features
- algolia search on docs - (13690f3) - yuvrajjsingh0
#### Miscellaneous Chores
- docs for bare airborne integration - (9cdc228) - yuvrajjsingh0

- - -

## v0.42.1 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.7.1
- airborne_server bumped to airborne_server-v0.23.1
### Global changes

- - -

## v0.42.0 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.7.0
### Global changes

- - -

## v0.41.0 - 2026-07-14
### Package updates
- airborne_server bumped to airborne_server-v0.23.0
- smithy bumped to smithy-v0.6.0
### Global changes
#### Bug Fixes
- paths and collisions with assets - (622f926) - yuvrajjsingh0

- - -

## v0.40.0 - 2026-07-07
### Package updates
- smithy bumped to smithy-v0.5.0
- airborne_dashboard bumped to airborne_dashboard-v0.15.0
- airborne_server bumped to airborne_server-v0.22.0
### Global changes
#### Features
- airborne documentation end-to-end - (b895096) - yuvrajjsingh0

- - -

## v0.39.0 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.21.0
### Global changes

- - -

## v0.38.2 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.14.2
- airborne_server bumped to airborne_server-v0.20.2
### Global changes

- - -

## v0.38.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.20.1
### Global changes

- - -

## v0.38.0 - 2026-07-02
### Package updates
- airborne_server bumped to airborne_server-v0.20.0
### Global changes
#### Features
- Use superposition provider for serving release - (667d3f4) - yuvrajjsingh0
- Remote provider - (6c24498) - yuvrajjsingh0
#### Miscellaneous Chores
- fix CI - (067433a) - yuvrajjsingh0
- remove dead and deprecated code failing lint checks - (e98960f) - yuvrajjsingh0
- nix flake update for rust 1.91.1 - (a92d80a) - yuvrajjsingh0
- update nix flake - (3016357) - yuvrajjsingh0

- - -

## v0.37.2 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.19.3
### Global changes

- - -

## v0.37.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.19.2
- airborne_dashboard bumped to airborne_dashboard-v0.14.1
### Global changes

- - -

## v0.37.0 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.6.0
### Global changes

- - -

## v0.36.5 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.5.4
### Global changes

- - -

## v0.36.4 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.9
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.5.3
- airborne_server bumped to airborne_server-v0.19.1
### Global changes

- - -

## v0.36.3 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.8
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.5.2
### Global changes

- - -

## v0.36.2 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.7
### Global changes

- - -

## v0.36.1 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.6
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.5.1
### Global changes

- - -

## v0.36.0 - 2026-05-11
### Package updates
- airborne_server bumped to airborne_server-v0.19.0
- airborne_dashboard bumped to airborne_dashboard-v0.14.0
### Global changes
#### Features
- migration to OIDC and provider based admin apis - (7463358) - yuvrajjsingh0
- casbin - (1232b11) - yuvrajjsingh0

- - -

## v0.35.0 - 1970-01-01
### Package updates
- airborne_cli bumped to airborne_cli-v0.4.0
### Global changes

- - -

## v0.34.2 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.18.2
### Global changes

- - -

## v0.34.1 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.13.2
- airborne_server bumped to airborne_server-v0.18.1
### Global changes

- - -

## v0.34.0 - 2026-05-06
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.5.0
### Global changes
#### Bug Fixes
- Updating submodule URL to https to fix SPM error - (d39b22e) - Balaganesh S
#### Features
- Migrating ApplicationManifest & ApplicationManager to Swift - (92b7ed0) - Balaganesh S

- - -

## v0.33.0 - 2026-04-20
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.4.0
### Global changes
#### Features
- PICAF-31326 Migrating iOS core classes to Swift - (05067af) - Balaganesh S

- - -

## v0.32.0 - 1970-01-01
### Package updates
- airborne_sdk_android bumped to airborne_sdk_android-v0.2.0
### Global changes

- - -

## v0.31.2 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.5
### Global changes

- - -

## v0.31.1 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.13.1
### Global changes

- - -

## v0.31.0 - 1970-01-01
### Package updates
- airborne_core_cli bumped to airborne_core_cli-v0.4.0
- airborne_server_clients bumped to airborne_server_clients-v0.4.0
- smithy bumped to smithy-v0.4.0
### Global changes

- - -

## v0.30.1 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.4
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.3.2
### Global changes

- - -

## v0.30.0 - 2026-03-31
### Package updates
- airborne_server bumped to airborne_server-v0.18.0
### Global changes
#### Features
- upgrade superposition sdk to 0.99.2 - (00a4fe9) - yuvrajjsingh0

- - -

## v0.29.2 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.3.1
### Global changes

- - -

## v0.29.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.17.1
- airborne_react_native bumped to airborne_react_native-v0.3.3
### Global changes

- - -

## v0.29.0 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.3.0
### Global changes

- - -

## v0.28.0 - 2026-03-26
### Package updates
- airborne_server_clients bumped to airborne_server_clients-v0.3.0
- airborne_core_cli bumped to airborne_core_cli-v0.3.0
- airborne_cli bumped to airborne_cli-v0.3.0
### Global changes
#### Features
- add platform-specific configuration and improve file processing and update smithy-cli-generator submodule - (823cfe5) - Yash Rajput

- - -

## v0.27.0 - 1970-01-01
### Package updates
- airborne_sdk_android bumped to airborne_sdk_android-v0.1.0
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.2.0
### Global changes

- - -

## v0.26.1 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.1.5
### Global changes

- - -

## v0.26.0 - 2026-03-09
### Package updates
- airborne_server bumped to airborne_server-v0.17.0
### Global changes
#### Features
- use master key for symmetric encryption/decryption of secrets - (5995d62) - yuvrajjsingh0

- - -

## v0.25.0 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.16.0
- airborne_core_cli bumped to airborne_core_cli-v0.2.5
- smithy bumped to smithy-v0.3.0
- airborne_server_clients bumped to airborne_server_clients-v0.2.4
- airborne_dashboard bumped to airborne_dashboard-v0.13.0
### Global changes

- - -

## v0.24.4 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.15.3
### Global changes

- - -

## v0.24.3 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.1.4
### Global changes

- - -

## v0.24.2 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.15.2
- airborne_dashboard bumped to airborne_dashboard-v0.12.1
### Global changes

- - -

## v0.24.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.15.1
### Global changes

- - -

## v0.24.0 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.12.0
- airborne_server bumped to airborne_server-v0.15.0
### Global changes

- - -

## v0.23.3 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.11.7
- airborne_server bumped to airborne_server-v0.14.3
### Global changes

- - -

## v0.23.2 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.2
### Global changes

- - -

## v0.23.1 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.1
### Global changes

- - -

## v0.23.0 - 1970-01-01
### Package updates
- airborne_cli bumped to airborne_cli-v0.2.0
### Global changes

- - -

## v0.22.2 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.14.2
### Global changes

- - -

## v0.22.1 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.11.6
- airborne_server bumped to airborne_server-v0.14.1
### Global changes

- - -

## v0.22.0 - 2026-01-27
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.11.5
### Global changes
#### Features
- Update smithy-cli-generator submodule URL - (7dcb2d8) - Yash Rajput

- - -

## v0.21.0 - 2026-01-12
### Package updates
- airborne_server bumped to airborne_server-v0.14.0
### Global changes
#### Features
- automatic superposition migrations - (eb24de7) - yuvrajjsingh0

- - -

## v0.20.1 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.11.4
### Global changes

- - -

## v0.20.0 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.13.0
### Global changes

- - -

## v0.19.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.12.4
- airborne_dashboard bumped to airborne_dashboard-v0.11.3
### Global changes

- - -

## v0.19.0 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.3.0
### Global changes

- - -

## v0.18.3 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.12.3
### Global changes

- - -

## v0.18.2 - 2026-01-06
### Package updates
- airborne_server bumped to airborne_server-v0.12.2
- airborne_core_cli bumped to airborne_core_cli-v0.2.4
- airborne_server_clients bumped to airborne_server_clients-v0.2.3
- airborne_dashboard bumped to airborne_dashboard-v0.11.2
- airborne_cli bumped to airborne_cli-v0.1.8
- smithy bumped to smithy-v0.2.1
### Global changes
#### Bug Fixes
- support Google OAuth in personal access token flow - (4737bd0) - Yash Rajput

- - -

## v0.18.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.12.1
- airborne_dashboard bumped to airborne_dashboard-v0.11.1
### Global changes

- - -

## v0.18.0 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.12.0
- airborne_dashboard bumped to airborne_dashboard-v0.11.0
### Global changes

- - -

## v0.17.4 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.2.3
- airborne_server_clients bumped to airborne_server_clients-v0.2.2
- airborne_dashboard bumped to airborne_dashboard-v0.10.7
- airborne_server bumped to airborne_server-v0.11.2
- airborne_cli bumped to airborne_cli-v0.1.7
- airborne_core_cli bumped to airborne_core_cli-v0.2.3
### Global changes

- - -

## v0.17.3 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.11.1
- airborne_dashboard bumped to airborne_dashboard-v0.10.6
- airborne_server_clients bumped to airborne_server_clients-v0.2.1
- airborne_core_cli bumped to airborne_core_cli-v0.2.2
- airborne_react_native bumped to airborne_react_native-v0.2.2
- airborne_cli bumped to airborne_cli-v0.1.6
### Global changes

- - -

## v0.17.2 - 1970-01-01
### Package updates
- airborne_cli bumped to airborne_cli-v0.1.5
- airborne_core_cli bumped to airborne_core_cli-v0.2.1
- airborne_dashboard bumped to airborne_dashboard-v0.10.5
### Global changes

- - -

## v0.17.1 - 2026-01-05
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.2.1
### Global changes
#### Bug Fixes
- updated node version to 24 in release.yaml - (d99f9be) - Yaswanth

- - -

## v0.17.0 - 1970-01-01
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.2.0
### Global changes

- - -

## v0.16.0 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.11.0
### Global changes

- - -

## v0.15.9 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.10.6
### Global changes

- - -

## v0.15.8 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.10.5
### Global changes

- - -

## v0.15.7 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.10.4
- airborne_dashboard bumped to airborne_dashboard-v0.10.4
### Global changes

- - -

## v0.15.6 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.10.3
### Global changes

- - -

## v0.15.5 - 2025-12-07
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.10.2
- airborne_react_native bumped to airborne_react_native-v0.1.3
- airborne_cli bumped to airborne_cli-v0.1.4
### Global changes
#### Bug Fixes
- Remove critical vulnerability via npm audit fix - (8c8f631) - George James

- - -

## v0.15.4 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.10.3
### Global changes

- - -

## v0.15.3 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.10.1
- airborne_server bumped to airborne_server-v0.10.2
### Global changes

- - -

## v0.15.2 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.1.3
### Global changes

- - -

## v0.15.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.10.1
### Global changes

- - -

## v0.15.0 - 2025-11-18
### Package updates
- smithy bumped to smithy-v0.2.0
- airborne_core_cli bumped to airborne_core_cli-v0.2.0
- airborne_server bumped to airborne_server-v0.10.0
- airborne_server_clients bumped to airborne_server_clients-v0.2.0
- airborne_react_native bumped to airborne_react_native-v0.1.2
- airborne_dashboard bumped to airborne_dashboard-v0.10.0
### Global changes
#### Bug Fixes
- Node dependencies - (401031c) - ayush.jain@juspay.in
#### Build system
- **(deps-dev)** bump @react-native-community/cli - (0b4253f) - dependabot[bot]
#### Features
- add pagination to list packages and releases - (760909b) - Yash Rajput

- - -

## v0.14.1 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.9.1
### Global changes

- - -

## v0.14.0 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.1.2
- airborne_dashboard bumped to airborne_dashboard-v0.9.0
- airborne_server bumped to airborne_server-v0.9.0
### Global changes

- - -

## v0.13.6 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.1.1
### Global changes

- - -

## v0.13.5 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.8.1
### Global changes

- - -

## v0.13.4 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.8.4
### Global changes

- - -

## v0.13.3 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.8.3
### Global changes

- - -

## v0.13.2 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.8.2
### Global changes

- - -

## v0.13.1 - 1970-01-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.8.1
- airborne_cli bumped to airborne_cli-v0.1.3
### Global changes

- - -

## v0.13.0 - 1970-01-01
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.1.0
### Global changes

- - -

## v0.12.0 - 2025-10-28
### Package updates
- airborne_core_cli bumped to airborne_core_cli-v0.1.2
- airborne_server_clients bumped to airborne_server_clients-v0.1.3
- airborne_dashboard bumped to airborne_dashboard-v0.8.0
- airborne_server bumped to airborne_server-v0.8.0
### Global changes
#### Bug Fixes
- make CLI name dynamic in configure command - (13ab4b7) - Yash Rajput

- - -

## v0.11.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.7.1
### Global changes

- - -

## v0.11.0 - 2025-10-17
### Package updates
- airborne_server bumped to airborne_server-v0.7.0
- smithy bumped to smithy-v0.1.1
- airborne_cli bumped to airborne_cli-v0.1.2
- airborne_core_cli bumped to airborne_core_cli-v0.1.1
- airborne_server_clients bumped to airborne_server_clients-v0.1.2
### Global changes
#### Bug Fixes
- npm releases - (6d08891) - Yash Rajput

- - -

## v0.10.1 - 2025-10-17
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.1.1
- airborne_server bumped to airborne_server-v0.6.1
- airborne_cli bumped to airborne_cli-v0.1.1
- airborne_server_clients bumped to airborne_server_clients-v0.1.1
### Global changes
#### Bug Fixes
- fix release pipeline - (9e0d102) - george.james

- - -

## v0.10.0 - 2025-10-16
### Package updates
- airborne_core_cli bumped to airborne_core_cli-v0.1.0
- smithy bumped to smithy-v0.1.0
- airborne_server_clients bumped to airborne_server_clients-v0.1.0
- airborne_server bumped to airborne_server-v0.6.0
- airborne_dashboard bumped to airborne_dashboard-v0.7.0
- airborne_cli bumped to airborne_cli-v0.1.0
- airborne_react_native bumped to airborne_react_native-v0.1.0
### Global changes
#### Bug Fixes
- remove redundant npm version calls for packages - (ebc8cd8) - yash.rajput.001
#### Features
- add access token authentication using client_id and client_secret - (9687906) - yash.rajput.001
- added airborne cli - (545c8a7) - yash.rajput.001

- - -

## v0.9.1 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.5.1
### Global changes

- - -

## v0.9.0 - 2025-10-08
### Package updates
- airborne_server bumped to airborne_server-v0.5.0
### Global changes
#### Features
- Added support to build zip files for iOS - (155c8f8) - george.james

- - -

## v0.8.0 - 2025-10-08
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.6.0
### Global changes
#### Build system
- fix release action reading stale head - (b6b5359) - ayush.jain@juspay.in

- - -

## v0.7.4 - 1970-01-01
### Package updates
- airborne_server bumped to airborne_server-v0.4.2
### Global changes

- - -

## v0.7.3 - 1970-01-01
### Package updates
- airborne_sdk_android bumped to airborne_sdk_android-v0.0.1
### Global changes

- - -

## v0.7.2 - 2025-10-06
### Package updates
- airborne_react_native bumped to airborne_react_native-v0.0.2
### Global changes
#### Bug Fixes
- Renamed class name for old arch - (5b57e2c) - Balaganesh S

- - -

## v0.7.1 - 2025-10-04
### Package updates
- airborne_server bumped to airborne_server-v0.4.1
- airborne_cli_react_native bumped to airborne_cli_react_native-v0.0.1
- airborne_react_native bumped to airborne_react_native-v0.0.1
### Global changes
#### Bug Fixes
- node module dependancies corrected for npmjs - (0bb90db) - george.james

- - -

## v0.7.0 - 2025-10-04
### Package updates
- airborne_server bumped to airborne_server-v0.4.0
- airborne_dashboard bumped to airborne_dashboard-v0.5.0
### Global changes
#### Features
- Support for Cohort dimensions - (0b34748) - yuvrajjsingh0

- - -

## v0.6.0 - 2025-10-03
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.4.0
- airborne_server bumped to airborne_server-v0.3.0
### Global changes
#### Features
- Application default config and auto population in release creation - (c11cc64) - yuvrajjsingh0

- - -

## v0.5.0 - 2025-10-03
### Package updates
- airborne_server bumped to airborne_server-v0.2.0
- airborne_dashboard bumped to airborne_dashboard-v0.3.0
### Global changes
#### Build system
- added contents write for release step - (6088c25) - george.james

- - -

## v0.4.1 - 2025-10-03
### Package updates
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.0.2
### Global changes
#### Bug Fixes
- dashboard and npm release - (f9df54e) - ayush.jain@juspay.in
- Initial Package for SPM integration testing - (f97ba84) - Balaganesh S
- header imports & package name - (618566d) - Balaganesh S

- - -

## v0.4.0 - 2025-10-01
### Package updates
- airborne_dashboard bumped to airborne_dashboard-v0.2.0
- airborne_react_plugin bumped to airborne_react_plugin-v0.1.1
- airborne_sdk_ios bumped to airborne_sdk_ios-v0.0.1
- airborne_analytics_server bumped to airborne_analytics_server-v0.1.0
- airborne_server bumped to airborne_server-v0.1.0
### Global changes
#### Bug Fixes
- **(release)** Analytics dockerfile and add dashboard ghcr release - (450568e) - ayush.jain@juspay.in
- Respect toss from application for release - (1ca7fe9) - george.james
- release step - (c18214e) - ayush.jain@juspay.in
#### Build system
- add npm release - (43f984f) - ayush.jain@juspay.in

- - -

## v0.1.0 - 2025-09-24
### Package updates
- airborne_react_plugin bumped to airborne_react_plugin-v0.1.0
- airborne_dashboard bumped to airborne_dashboard-v0.1.0
- airborne_cli bumped to airborne_cli-v0.0.1
### Global changes
#### Bug Fixes
- Server lint issues - (7e69f84) - ayush.jain@juspay.in
- Analytics server lint issues - (1a84c2e) - ayush.jain@juspay.in
- Makefile - analytics server related changes - (d511312) - ayush.jain@juspay.in
- Build issues - (3f627c2) - ayush.jain@juspay.in
- landing page changes and workers - (6a0927d) - yuvrajjsingh0
- skip-ci issue in release - (05d5354) - ayush.jain@juspay.in
- path in cog pre_pump_hook - (36a7767) - ayush.jain@juspay.in
- version output from release step - (13316ff) - ayush.jain@juspay.in
#### Build system
- Added github private key - (8d74937) - george.james
- Switch to ssh url and back - (76a0c20) - george.james
#### Features
- Better local setup - (465ea3c) - ayush.jain@juspay.in
- Common setup for rust folders - (228a269) - ayush.jain@juspay.in
- new architectecture for files, packages and releases - (faf59a3) - yuvrajjsingh0
- new architecture for views and analytics - (e72fc77) - yash.rajput.001
- introduce unified versioning - (b1d910e) - ayush.jain@juspay.in
#### Miscellaneous Chores
- Use 2018 edition submodule - (3dc3d12) - ayush.jain@juspay.in
- fix rebase misses - (ea91dd3) - ayush.jain@juspay.in
#### Refactoring
- Rename analytics-server to airborne_analytics_server - (1bcca04) - ayush.jain@juspay.in
- Move server/dashboard_nextjs to airborne_dashboard - (68b6d6f) - ayush.jain@juspay.in
- Rename server to airborne_server - (3ff65b6) - ayush.jain@juspay.in
- Rename react-plugin to airborne-react-plugin - (09d023d) - ayush.jain@juspay.in
- Rename iOS to airborne_sdk_iOS - (e224d96) - ayush.jain@juspay.in
- Rename android to airborne_sdk_android - (bd26a28) - ayush.jain@juspay.in

- - -

Changelog generated by [cocogitto](https://github.com/cocogitto/cocogitto).