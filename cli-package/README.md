# Blokd UI CLI

From your Blokd project directory:

```sh
npx blokd-ui list
npx blokd-ui add button
npm install @lucide/icons
```

Import the button from `./ui/component/button` in a file under `src/`. The installer copies the component and its registry dependencies into `src/ui/` and lists any npm dependencies to install. Existing files are skipped unless you pass `--force`. Use `--dir` to choose another directory.

This launcher uses the component registry bundled with its pinned version of `@fierst/blokd-ui`. Run `npx blokd-ui --help` for the command list.
