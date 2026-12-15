# canvas/context-manager, built

`@wix/motion`, `@wix/interact`, `@wix/interact-canvas`, `@wix/interact-validate` and `@wix/splittext` from
[`canvas/context-manager`](https://github.com/ameerf-wix/interact/tree/canvas/context-manager) at
566ea12, built (`yarn build`) and packed (`yarn workspace <name> pack`), with `scripts` and `devDependencies`
removed so package managers install them from git without building anything.

```json
"@wix/interact-canvas": "github:ameerf-wix/interact#canvas/context-manager-dist&path:/interact-canvas",
"@wix/interact-validate": "github:ameerf-wix/interact#canvas/context-manager-dist&path:/interact-validate"
```

To refresh from a newer commit of `canvas/context-manager`: in a checkout of it, `yarn install` and
`yarn build`, then `yarn workspace <name> pack` for each package, extract each archive's `package/` folder over
the folder of the same name here, remove `scripts` and `devDependencies` from each `package.json`
and any `dist/*.tsbuildinfo`, and commit with the source commit in the message.
