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

# Step by Step CI/CD install (repeat git actions workflow)

Set env variable (token for shieldiot-info):
`export NODE_AUTH_TOKEN="put_your_npm_token_here"`

Add Scope:
`node tools/packagejson name @shieldiot/pulse-lib`

Bump Version:
`node tools/packagejson version 1.0.14`

Publish to NPM
`npm publish`


