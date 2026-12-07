# Step by Step manual install


##### Install dependencies with npm:

Install dependencies:
`npm i`

Build package:
`npm run build`


##### Test locally:

Create a symlink in the global folder:
`npm link`

Go to another folder (the consumer project) and run:
`npm link pulse-lib`

Uninstall the globally-installed package:
`npm uninstall pulse-lib -g`

# Publishing

Versions are published only by pulse-api master builds, through the `shieldiot/pulse-client-lib` GitHub mirror with npm trusted publishing. npm tokens are disallowed on this package, so manual `npm publish` doesn't work. See `docs/client-lib-publishing.md` in pulse-api.
