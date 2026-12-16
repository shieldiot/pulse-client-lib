# pulse-client-lib

Generated mirror of the `client_lib/` folder of pulse-api. Do not edit this repository or open pull requests here: every master build of pulse-api overwrites it.

It exists only to publish these packages to npmjs.com with npm trusted publishing (GitHub Actions OIDC, with provenance):

| Package | Tag pushed by pulse-api | Version |
|---|---|---|
| `@shieldiot/ngx-pulseiot-lib` (Angular 20) | `ngx-v2.20.N` | `2.20.N` |
| `@shieldiot/ngx-pulseiot-lib` (Angular 21) | `ngx-v2.21.N` | `2.21.N` |
| `@shieldiot/ngx-pulseiot-lib` (Angular 22) | `ngx-v2.22.N` | `2.22.N` |
| `@shieldiot/pulse-lib` (Axios) | `axios-v2.0.N` | `2.0.N` |

`N` is the pulse-api Bitbucket build number. Pushing a tag runs `.github/workflows/publish.yml` in the `npm-publish` environment.
