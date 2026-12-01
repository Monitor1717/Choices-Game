# WebLLM, vendored

`web-llm.js` is [@mlc-ai/web-llm](https://github.com/mlc-ai/web-llm) version **0.2.88** (npm, published 2026-11-10), Apache-2.0 (see `LICENSE`). It bundles its own dependencies: `@mlc-ai/web-runtime`, `@mlc-ai/web-tokenizers`, and `@mlc-ai/web-xgrammar` (Apache-2.0), and `loglevel` (MIT). Their notices are kept inline in the file.

The npm package ships one ES module, `lib/index.js`. A page opened from disk cannot load ES modules (DESIGN.md 16), so it was turned into an ordinary script that sets one global, `webllm`, with no other change:

```
npm pack @mlc-ai/web-llm@0.2.88
tar xzf mlc-ai-web-llm-0.2.88.tgz
npx esbuild@0.24.0 package/lib/index.js --format=iife --global-name=webllm --outfile=web-llm.js
```

The game never loads this file unless the player turns flavor on and picks "In the browser" (`js/ui/flavor.js`). It then downloads the chosen model's weights from huggingface.co and its compiled library from raw.githubusercontent.com, once, into the browser's Cache Storage.

To update: repeat the steps above with a newer version, check `prebuiltAppConfig.model_list` still has the models `js/ui/flavor.js` offers, and change the version here and in `flavor.js` (`WEBLLM_VERSION`).
