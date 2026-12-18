# Changelog

All notable changes to this project will be documented in this file.

## [1.19.4](https://github.com/inference-gateway/opentask/compare/v1.19.3...v1.19.4) (2026-12-18)

### 🐛 Bug Fixes

* **bridge:** dial the daemon's new default port 27789 ([#319](https://github.com/inference-gateway/opentask/issues/319)) ([61610da](https://github.com/inference-gateway/opentask/commit/61610da243036ced49b777c7c200e5753b67e481))

### 📚 Documentation

* add Firefox XPI install and enterprise-policy examples ([#316](https://github.com/inference-gateway/opentask/issues/316)) ([e4f6f30](https://github.com/inference-gateway/opentask/commit/e4f6f305495c66be1e3bbd421d8d6c9e7315dbeb))
* align store privacy declarations with agent-opened-tab bridge ([#312](https://github.com/inference-gateway/opentask/issues/312)) ([f1d700c](https://github.com/inference-gateway/opentask/commit/f1d700cbc231d660ff81bcc1c191242958ab23c7))
* document Dependencies, Images, Prompts and workflow toggles ([#314](https://github.com/inference-gateway/opentask/issues/314)) ([0dc14a0](https://github.com/inference-gateway/opentask/commit/0dc14a06e0739ce0070abc6d00a6544f3a71f2ad))
* note Projects permission for App and side panel theme ([#313](https://github.com/inference-gateway/opentask/issues/313)) ([1fea481](https://github.com/inference-gateway/opentask/commit/1fea481b94294c764d3ceb3d5228b3439263364a))
* **store:** note CLI bridge prerequisite for the skill dropdown ([#315](https://github.com/inference-gateway/opentask/issues/315)) ([1b63cb9](https://github.com/inference-gateway/opentask/commit/1b63cb97ac67bc0ccfd14815517a627654f2fc82))

### 🔧 Miscellaneous

* **deps:** bump inference-gateway/infer-action ([#317](https://github.com/inference-gateway/opentask/issues/317)) ([b094725](https://github.com/inference-gateway/opentask/commit/b09472524f940a7559988e24c9270e41ff576314))
* **deps:** bump the npm group with 5 updates ([#318](https://github.com/inference-gateway/opentask/issues/318)) ([af4e06a](https://github.com/inference-gateway/opentask/commit/af4e06a99f6590e98dc5b86a93845167c583332d))

## [1.19.3](https://github.com/inference-gateway/opentask/compare/v1.19.2...v1.19.3) (2026-12-07)

### 👷 CI

* **tasks:** drop rust toolchain and stop persisting checkout token ([#304](https://github.com/inference-gateway/opentask/issues/304)) ([d9a2d60](https://github.com/inference-gateway/opentask/commit/d9a2d60ac431745ea321023667a63d2201f9780e)), closes [#303](https://github.com/inference-gateway/opentask/issues/303)

### 🔧 Miscellaneous

* **deps:** bump actions/setup-node ([#305](https://github.com/inference-gateway/opentask/issues/305)) ([77fc946](https://github.com/inference-gateway/opentask/commit/77fc946a22ec4bb27011cf1028d34b305e260f8b))
* **deps:** bump the npm group with 7 updates ([#306](https://github.com/inference-gateway/opentask/issues/306)) ([2e76bed](https://github.com/inference-gateway/opentask/commit/2e76bede9aa4012cd2d15587114e3a55274f69ff))

## [1.19.2](https://github.com/inference-gateway/opentask/compare/v1.19.1...v1.19.2) (2026-12-06)

### ♻️ Improvements

* **background:** check gh API responses through ghJson ([#299](https://github.com/inference-gateway/opentask/issues/299)) ([03f7d10](https://github.com/inference-gateway/opentask/commit/03f7d10acf0d047170ce0aaf2cb3143995f7dcb6)), closes [#295](https://github.com/inference-gateway/opentask/issues/295)
* **messages:** align the message contract with background handlers ([#300](https://github.com/inference-gateway/opentask/issues/300)) ([edc7857](https://github.com/inference-gateway/opentask/commit/edc785753cfaeeb5028bfd0adc8aa67f20ba1776))
* **options:** route runtime message sends through the ask helper ([#301](https://github.com/inference-gateway/opentask/issues/301)) ([a40c0f2](https://github.com/inference-gateway/opentask/commit/a40c0f24b1b6befdfa8a63f7cb17f1ab7513d97a))

### 👷 CI

* **release:** bump semantic-release to 26.0.1 on node 26 ([#302](https://github.com/inference-gateway/opentask/issues/302)) ([62810d5](https://github.com/inference-gateway/opentask/commit/62810d54d0156d00b89c8d9474757ba3fb9c1e61)), closes [#298](https://github.com/inference-gateway/opentask/issues/298)
* set up orchestrators from repos.yaml ([#293](https://github.com/inference-gateway/opentask/issues/293)) ([cc82962](https://github.com/inference-gateway/opentask/commit/cc829624a8c984e3e96b2d88177732f80cb9a804))

### 🔧 Miscellaneous

* **deps:** bump flox dependencies to latest ([#294](https://github.com/inference-gateway/opentask/issues/294)) ([0f6c5e4](https://github.com/inference-gateway/opentask/commit/0f6c5e41db4fca661ee600f167e65feb2ba2ff45))

## [1.19.1](https://github.com/inference-gateway/opentask/compare/v1.19.0...v1.19.1) (2026-12-05)

### ♻️ Improvements

* apply code readability guidelines ([#267](https://github.com/inference-gateway/opentask/issues/267)) ([d27ce17](https://github.com/inference-gateway/opentask/commit/d27ce17fbbce54d487e8ee86d4a9cc92bb2f51d4))
* **background:** fold three hand-rolled TTL caches into one cachedFor helper ([#281](https://github.com/inference-gateway/opentask/issues/281)) ([1cc2750](https://github.com/inference-gateway/opentask/commit/1cc27507dfd82069f0014404f32a68dbec9c086d))
* **background:** route onMessage through a handler table ([#282](https://github.com/inference-gateway/opentask/issues/282)) ([7ace6f2](https://github.com/inference-gateway/opentask/commit/7ace6f2348db22e0c763df59c2e8dfda53b62ffa))
* **bridge:** extract shared resetConnection teardown ([#289](https://github.com/inference-gateway/opentask/issues/289)) ([754a491](https://github.com/inference-gateway/opentask/commit/754a491f7db6f099ca23265dc29f44b7bb5fb64e)), closes [#277](https://github.com/inference-gateway/opentask/issues/277)
* **content:** route runtime message sends through the ask helper ([#290](https://github.com/inference-gateway/opentask/issues/290)) ([fed5cfb](https://github.com/inference-gateway/opentask/commit/fed5cfb7a1720931f4d9b5c6264d4dc6807db4b2))
* **storage:** collapse guard-or-default setting reads into getValid ([#285](https://github.com/inference-gateway/opentask/issues/285)) ([8e95a58](https://github.com/inference-gateway/opentask/commit/8e95a58751412bca5df2a4e5cfc238e992fa9cf1))

### 🐛 Bug Fixes

* **bridge:** restrict browser commands to the agent-opened tab and http(s) URLs ([#287](https://github.com/inference-gateway/opentask/issues/287)) ([90478d4](https://github.com/inference-gateway/opentask/commit/90478d4dcaf6f016f3a745a8036ff89a8f072fe9)), closes [#275](https://github.com/inference-gateway/opentask/issues/275)
* **sidepanel:** reload the input history from the CLI after each prompt ([#255](https://github.com/inference-gateway/opentask/issues/255)) ([8aec9a3](https://github.com/inference-gateway/opentask/commit/8aec9a34898b2dc9fa39b4b6cbff4a04470e43f4))

### 👷 CI

* align Dependabot schedule and grouping ([#259](https://github.com/inference-gateway/opentask/issues/259)) ([eea8759](https://github.com/inference-gateway/opentask/commit/eea8759963603fc818e2ba339d4d3c27d111a275))
* set up orchestrators from repos.yaml ([#261](https://github.com/inference-gateway/opentask/issues/261)) ([e8e9b52](https://github.com/inference-gateway/opentask/commit/e8e9b521c09846654105b32b066dd89d968ddebc))
* **workflows:** mirror the job-permission hardening into the vendored tasks.yml guide ([#292](https://github.com/inference-gateway/opentask/issues/292)) ([a9f93e8](https://github.com/inference-gateway/opentask/commit/a9f93e8b5fdbf51e9afaaee52cfee8406a4677e3)), references [#156](https://github.com/inference-gateway/opentask/issues/156) [#283](https://github.com/inference-gateway/opentask/issues/283)
* **workflows:** pin ci runner to ubuntu-24.04 and document org-managed [@main](https://github.com/main) callers ([#286](https://github.com/inference-gateway/opentask/issues/286)) ([c223c4d](https://github.com/inference-gateway/opentask/commit/c223c4df66ff33d4b2b49bcb32adc67a08aa7979))
* **workflows:** scope permissions to jobs, gate bot senders, drop unused persisted credentials ([#283](https://github.com/inference-gateway/opentask/issues/283)) ([6e3a7d4](https://github.com/inference-gateway/opentask/commit/6e3a7d456b4689061d81d6ed9bc946c699f9d9cc)), references [#273](https://github.com/inference-gateway/opentask/issues/273)

### 📚 Documentation

* **agents:** add code readability guidelines ([#264](https://github.com/inference-gateway/opentask/issues/264)) ([f436939](https://github.com/inference-gateway/opentask/commit/f4369395ee9b2323417322e937d9162fba92fd9e))
* **agents:** fix repo-nav tab list and stale claims ([#268](https://github.com/inference-gateway/opentask/issues/268)) ([968f606](https://github.com/inference-gateway/opentask/commit/968f6064b1aeeeec349ecc3d1409a5e755371fb8))
* fix task check description and auto-refine toggle label in README ([#263](https://github.com/inference-gateway/opentask/issues/263)) ([5e8b3b6](https://github.com/inference-gateway/opentask/commit/5e8b3b67e5b7dd5cba4ba664a4c99d223963e1de))

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.308 -> 2.1.318 ([#254](https://github.com/inference-gateway/opentask/issues/254)) ([5d0af61](https://github.com/inference-gateway/opentask/commit/5d0af61327ba63cc4050278b120b107b5be5e1d7))
* **deps:** bump flox dependencies to latest ([#258](https://github.com/inference-gateway/opentask/issues/258)) ([eb1fad8](https://github.com/inference-gateway/opentask/commit/eb1fad8b92f20963fd2029def501aa254c57ae2a))
* **deps:** bump inference-gateway/infer-action ([#279](https://github.com/inference-gateway/opentask/issues/279)) ([060963d](https://github.com/inference-gateway/opentask/commit/060963d1fd2489869d84fd3150651b293e15e150))
* **deps:** bump the github-actions group with 2 updates ([#257](https://github.com/inference-gateway/opentask/issues/257)) ([e4c1d57](https://github.com/inference-gateway/opentask/commit/e4c1d57c223a57c6ded37b4a7519af8a8eeea336))
* **deps:** bump the github-actions group with 2 updates ([#269](https://github.com/inference-gateway/opentask/issues/269)) ([3bf1094](https://github.com/inference-gateway/opentask/commit/3bf1094135447298858d81f2ef32b2782229934a))
* **deps:** bump the npm group with 2 updates ([#260](https://github.com/inference-gateway/opentask/issues/260)) ([25fb55f](https://github.com/inference-gateway/opentask/commit/25fb55ffe80f16d20d9fab2bbca6f43821aedcc2))
* **deps:** bump the npm group with 6 updates ([#280](https://github.com/inference-gateway/opentask/issues/280)) ([b06e214](https://github.com/inference-gateway/opentask/commit/b06e2146baf5d97d6e0709aaa8987097bdd1d891))
* **deps:** bump the npm group with 7 updates ([#256](https://github.com/inference-gateway/opentask/issues/256)) ([2212ba7](https://github.com/inference-gateway/opentask/commit/2212ba70ec6c4b91200c269b8610978d9450e515))
* **deps:** bump the npm group with 8 updates ([#270](https://github.com/inference-gateway/opentask/issues/270)) ([9290dc2](https://github.com/inference-gateway/opentask/commit/9290dc24b24c022e7c317f7a7f4da5e0f7560084))
* **lint:** reject inline comments inside function bodies ([#288](https://github.com/inference-gateway/opentask/issues/288)) ([7b02b56](https://github.com/inference-gateway/opentask/commit/7b02b569d4ad7d34a3e52d82ab39e096d86164dd)), references [#287](https://github.com/inference-gateway/opentask/issues/287)

## [1.19.0](https://github.com/inference-gateway/opentask/compare/v1.18.0...v1.19.0) (2026-11-09)

### ✨ Features

* **bridge:** read the CLI bridge settings from enterprise policy ([#253](https://github.com/inference-gateway/opentask/issues/253)) ([58a922e](https://github.com/inference-gateway/opentask/commit/58a922e825c1889cbbf32b33e948b9fed07e2b0f))

### ♻️ Improvements

* **bridge:** stop sending and reading the daemon handshake's protocol_version ([#249](https://github.com/inference-gateway/opentask/issues/249)) ([2b855d3](https://github.com/inference-gateway/opentask/commit/2b855d3b3a998a3ffb422803a731db4ea97d4b38)), closes [#248](https://github.com/inference-gateway/opentask/issues/248)

### 🐛 Bug Fixes

* **firefox:** keep the bridge's ws:// to the daemon from being upgraded to wss:// ([#252](https://github.com/inference-gateway/opentask/issues/252)) ([f8d6985](https://github.com/inference-gateway/opentask/commit/f8d69852d03113fb8999c6412998dc0f8f9d90c0))

### 👷 CI

* **release:** label issues and PRs shipped in an rc with rc ([#247](https://github.com/inference-gateway/opentask/issues/247)) ([fca56e6](https://github.com/inference-gateway/opentask/commit/fca56e665dd462a213f317289188b8119c6efb2c))

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.296 -> 2.1.308 ([#244](https://github.com/inference-gateway/opentask/issues/244)) ([c1c410a](https://github.com/inference-gateway/opentask/commit/c1c410a4c38fc90b704dd992c5f7ca076747ebeb))
* **deps:** bump inference-gateway/infer-action ([#245](https://github.com/inference-gateway/opentask/issues/245)) ([8199960](https://github.com/inference-gateway/opentask/commit/81999604ca952c07ac7241b985b753882ac48ed4))
* **deps:** bump inference-gateway/infer-action ([#250](https://github.com/inference-gateway/opentask/issues/250)) ([aa6c377](https://github.com/inference-gateway/opentask/commit/aa6c3771a26265ae51c61f7d04e69a0b56f27386))
* **deps:** bump the npm group with 4 updates ([#246](https://github.com/inference-gateway/opentask/issues/246)) ([059d424](https://github.com/inference-gateway/opentask/commit/059d42481818054b9428952aeb7838e8832a3398))
* **deps:** bump the npm group with 6 updates ([#251](https://github.com/inference-gateway/opentask/issues/251)) ([1790122](https://github.com/inference-gateway/opentask/commit/1790122ea069420f6878a10817609aa07398bb2b))

## [1.18.0](https://github.com/inference-gateway/opentask/compare/v1.17.2...v1.18.0) (2026-10-26)

### ✨ Features

* **bridge:** mirror threads streaming in other daemon clients ([#242](https://github.com/inference-gateway/opentask/issues/242)) ([1d1ba40](https://github.com/inference-gateway/opentask/commit/1d1ba40605ffac8a6e2336ed280e668448842b4b))

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#238](https://github.com/inference-gateway/opentask/issues/238)) ([2b2f924](https://github.com/inference-gateway/opentask/commit/2b2f92425525fa851042a4af4165f0e2b75b8860))

### 🔧 Miscellaneous

* **biome:** add lint and format tooling ([#243](https://github.com/inference-gateway/opentask/issues/243)) ([850e137](https://github.com/inference-gateway/opentask/commit/850e137372a0ba5b8e9e6904f4003559cf51a591))
* **deps:** bump infer CLI v0.230.0 -> v0.231.1 ([#239](https://github.com/inference-gateway/opentask/issues/239)) ([fce64d1](https://github.com/inference-gateway/opentask/commit/fce64d14688a9ff473c6e5fcfd99c5db14f64d96))
* **deps:** bump inference-gateway/infer-action ([#240](https://github.com/inference-gateway/opentask/issues/240)) ([80710ca](https://github.com/inference-gateway/opentask/commit/80710ca746c882044b737f5f48bc6896fe1f019c))
* **deps:** bump the npm group with 5 updates ([#241](https://github.com/inference-gateway/opentask/issues/241)) ([e9f7521](https://github.com/inference-gateway/opentask/commit/e9f7521b86812b5859642412a1e3aec1f8f606eb))
* **deps:** upgrade infer cli ([6ed752b](https://github.com/inference-gateway/opentask/commit/6ed752b2f5863cdd2c479b7d1bcc0f9bbc037394))

## [1.17.2](https://github.com/inference-gateway/opentask/compare/v1.17.1...v1.17.2) (2026-10-19)

### 🐛 Bug Fixes

* **options:** save CLI bridge settings on blur, not per keystroke ([#237](https://github.com/inference-gateway/opentask/issues/237)) ([4d5bb81](https://github.com/inference-gateway/opentask/commit/4d5bb81c4ef2d72a0a7704711f8ab2b403743949))

## [1.17.1](https://github.com/inference-gateway/opentask/compare/v1.17.0...v1.17.1) (2026-10-19)

### 📚 Documentation

* **skill:** cover installing the workflow from the infer CLI ([#236](https://github.com/inference-gateway/opentask/issues/236)) ([00085f3](https://github.com/inference-gateway/opentask/commit/00085f3a128efff1bd3a55f2871169e98c0690b3))

## [1.17.0](https://github.com/inference-gateway/opentask/compare/v1.16.1...v1.17.0) (2026-10-18)

### ✨ Features

* **bridge:** connect the panel to the infer daemon AG-UI binding ([#213](https://github.com/inference-gateway/opentask/issues/213)) ([ff41b15](https://github.com/inference-gateway/opentask/commit/ff41b150f159104f3c26a0391a52c66a3c065dab)), closes [#209](https://github.com/inference-gateway/opentask/issues/209)
* **recording:** record the current tab to distill skills from a captured flow ([#205](https://github.com/inference-gateway/opentask/issues/205)) ([f0162ef](https://github.com/inference-gateway/opentask/commit/f0162efed5d41c42e19f6989efe5731d4ec72266))

### ♻️ Improvements

* **recording:** check and install frame tools through the CLI's binaries commands ([#215](https://github.com/inference-gateway/opentask/issues/215)) ([8fed45b](https://github.com/inference-gateway/opentask/commit/8fed45b09121a089559d25bffc6259c8fb064c67)), references [inference-gateway/cli#1352](https://github.com/inference-gateway/cli/issues/1352)

### 🐛 Bug Fixes

* **bridge:** reach the CLI bridge on firefox and safari ([#228](https://github.com/inference-gateway/opentask/issues/228)) ([1f934e5](https://github.com/inference-gateway/opentask/commit/1f934e5ab65603cd08b360c45c4419a99476aa29))
* **markdown:** rewrite per-project artifact images onto the daemon route ([#212](https://github.com/inference-gateway/opentask/issues/212)) ([e426f9d](https://github.com/inference-gateway/opentask/commit/e426f9d1cff82ef0d14aabfce8efa5baf093bc68))
* **sidepanel:** preserve messages and reduce screenshots ([#235](https://github.com/inference-gateway/opentask/issues/235)) ([0bb8da7](https://github.com/inference-gateway/opentask/commit/0bb8da7f494dde8942dc04691eedb282654e15d7))

### 📚 Documentation

* **agents:** add code readability guidelines ([#224](https://github.com/inference-gateway/opentask/issues/224)) ([b7e5b57](https://github.com/inference-gateway/opentask/commit/b7e5b573e58420aceb19e1e2629e82d6cc423cb7))
* correct release assets and install/record controls ([#225](https://github.com/inference-gateway/opentask/issues/225)) ([d8df51e](https://github.com/inference-gateway/opentask/commit/d8df51e8fbddb9974662dcd9bf1370245cfa8594))
* **skill:** always start the bash allow-list with task ([#208](https://github.com/inference-gateway/opentask/issues/208)) ([d3cb24d](https://github.com/inference-gateway/opentask/commit/d3cb24d66d9456a74a50c611562c707cb61f603c))
* **store:** declare the tab-recording permissions in the Chrome and Edge listings ([#216](https://github.com/inference-gateway/opentask/issues/216)) ([3b6ab38](https://github.com/inference-gateway/opentask/commit/3b6ab384da7e8cbb51435fba85091ffcc2c48602))
* **store:** fix permission scope and drop unused github host ([#226](https://github.com/inference-gateway/opentask/issues/226)) ([f433101](https://github.com/inference-gateway/opentask/commit/f433101ad89e3bf97884954e651d8cea04e6bf9f))
* **store:** point workflow install at Options -> Workflows ([#227](https://github.com/inference-gateway/opentask/issues/227)) ([6e2d814](https://github.com/inference-gateway/opentask/commit/6e2d8149efcacefa8ca6b029405fd3b18710c91e))

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.280 -> 2.1.283 ([#210](https://github.com/inference-gateway/opentask/issues/210)) ([7418437](https://github.com/inference-gateway/opentask/commit/741843741b0e5e15db649fb96a8d6cab5dc1954a))
* **deps:** bump claude-code 2.1.283 -> 2.1.285 ([#217](https://github.com/inference-gateway/opentask/issues/217)) ([ae53da8](https://github.com/inference-gateway/opentask/commit/ae53da878c87a77cd0164c235d23287f52cee73b))
* **deps:** bump claude-code 2.1.285 -> 2.1.289 ([#229](https://github.com/inference-gateway/opentask/issues/229)) ([8a1ea5f](https://github.com/inference-gateway/opentask/commit/8a1ea5f96332961bd88e72dd4d2aa9714a6d83bc))
* **deps:** bump infer CLI v0.208.2 -> v0.218.0 ([#211](https://github.com/inference-gateway/opentask/issues/211)) ([6937562](https://github.com/inference-gateway/opentask/commit/69375629212483a78ddff52573c5c35f54119bf3))
* **deps:** bump infer CLI v0.218.0 -> v0.221.1 ([#214](https://github.com/inference-gateway/opentask/issues/214)) ([6cf496f](https://github.com/inference-gateway/opentask/commit/6cf496f5dede7f899b3fb23277839e785af9ebfd))
* **deps:** bump infer CLI v0.221.1 -> v0.226.0 ([#230](https://github.com/inference-gateway/opentask/issues/230)) ([f54a6bd](https://github.com/inference-gateway/opentask/commit/f54a6bd5755d13e1eee7bbafb8abb1583d19a973))
* **deps:** bump inference-gateway/infer-action ([#218](https://github.com/inference-gateway/opentask/issues/218)) ([59970f1](https://github.com/inference-gateway/opentask/commit/59970f14ed68c9f8284bcc6ec3732cf5f14dcff9))
* **deps:** bump inference-gateway/infer-action ([#231](https://github.com/inference-gateway/opentask/issues/231)) ([dab5c96](https://github.com/inference-gateway/opentask/commit/dab5c96f57de67f762ac6260e5ce0c6340f0537f))
* **deps:** bump the github-actions group with 3 updates ([#233](https://github.com/inference-gateway/opentask/issues/233)) ([41a9f74](https://github.com/inference-gateway/opentask/commit/41a9f7402b8121bcf7c91cfaa419d9bafe4d8c6e))
* **deps:** bump the npm group with 4 updates ([#219](https://github.com/inference-gateway/opentask/issues/219)) ([d9a18aa](https://github.com/inference-gateway/opentask/commit/d9a18aa71063ca492404aedf22db6cdeff33ca33))
* **deps:** bump the npm group with 5 updates ([#232](https://github.com/inference-gateway/opentask/issues/232)) ([b9c2226](https://github.com/inference-gateway/opentask/commit/b9c222688f906d208d5a6a734da200798d1ea84a))
* **deps:** bump the npm group with 7 updates ([#234](https://github.com/inference-gateway/opentask/issues/234)) ([849970d](https://github.com/inference-gateway/opentask/commit/849970dc317e78cc7c313598f79f2f62afaf20a3))
* **flox:** bump tool versions ([b3031a7](https://github.com/inference-gateway/opentask/commit/b3031a7d8bf673170251c39d0319f365185d601b))

## [1.16.1](https://github.com/inference-gateway/opentask/compare/v1.16.0...v1.16.1) (2026-09-26)

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#189](https://github.com/inference-gateway/opentask/issues/189)) ([78bbe2f](https://github.com/inference-gateway/opentask/commit/78bbe2f5ab044764368232347a8a00efa1d6841c))

### 📚 Documentation

* **agents:** add code readability guidelines ([#191](https://github.com/inference-gateway/opentask/issues/191)) ([b5393b1](https://github.com/inference-gateway/opentask/commit/b5393b10af947f5ccae7a3ef4a0404aec5a2fcca))
* **agents:** add code readability guidelines ([#192](https://github.com/inference-gateway/opentask/issues/192)) ([6849f8c](https://github.com/inference-gateway/opentask/commit/6849f8cb55918caf5d4c0ac85ade54cac8486b46))
* drop the remaining PAT-era GitHub access copy (skill doc, agent guidelines) ([#204](https://github.com/inference-gateway/opentask/issues/204)) ([e83f145](https://github.com/inference-gateway/opentask/commit/e83f145229d75cc7167cfe7e1b6302295398499e))
* **privacy:** align privacy docs with current permissions and network calls ([#201](https://github.com/inference-gateway/opentask/issues/201)) ([28c708f](https://github.com/inference-gateway/opentask/commit/28c708f8f6e2fea74dd73435de0fc3ce1d0e13df)), closes [#198](https://github.com/inference-gateway/opentask/issues/198) [#199](https://github.com/inference-gateway/opentask/issues/199)
* **readme:** fix release ZIP install step, board-status behavior, and roadmap ([#202](https://github.com/inference-gateway/opentask/issues/202)) ([06cf226](https://github.com/inference-gateway/opentask/commit/06cf22638d23a16c68a93adaeeb9afcdeea5fc3d))
* **readme:** replace PAT-era GitHub docs with the CLI bridge model ([#198](https://github.com/inference-gateway/opentask/issues/198)) ([832dc2f](https://github.com/inference-gateway/opentask/commit/832dc2fdaf94b2cc1ac1a23325a959315fe00aa7))
* **store:** align Safari guide with build, release, and bundle-identifier setup ([#203](https://github.com/inference-gateway/opentask/issues/203)) ([1551788](https://github.com/inference-gateway/opentask/commit/15517886652cb3b374eb1168e5c77a136b85e786))
* **store:** align store listings and privacy docs with the actual permissions and features ([#199](https://github.com/inference-gateway/opentask/issues/199)) ([254c7a3](https://github.com/inference-gateway/opentask/commit/254c7a305e725ba3a1ab3132dfc430d5fddc478f))

### 🔧 Miscellaneous

* **deps:** bump infer CLI v0.208.0 -> v0.208.2 ([#190](https://github.com/inference-gateway/opentask/issues/190)) ([4f3f4e4](https://github.com/inference-gateway/opentask/commit/4f3f4e4b2ac5d200e874098ddc9e2c54f61f9816))

## [1.16.0](https://github.com/inference-gateway/opentask/compare/v1.15.0...v1.16.0) (2026-09-26)

### ✨ Features

* **sidepanel:** render TodoWrite tool calls as a visual todo list ([#187](https://github.com/inference-gateway/opentask/issues/187)) ([805c741](https://github.com/inference-gateway/opentask/commit/805c7419d1ecac7df36629a0cdfc30f35ded8d9e)), references [inference-gateway/cli#1330](https://github.com/inference-gateway/cli/issues/1330) [#186](https://github.com/inference-gateway/opentask/issues/186)

### 📚 Documentation

* expand AGENTS.md with release, hook, and cross-browser conventions ([#184](https://github.com/inference-gateway/opentask/issues/184)) ([7ffb317](https://github.com/inference-gateway/opentask/commit/7ffb3171b590071a56ca9f056e3a8ec66762f71a))

### 🔧 Miscellaneous

* **deps:** bump the npm group with 4 updates ([#188](https://github.com/inference-gateway/opentask/issues/188)) ([91904e9](https://github.com/inference-gateway/opentask/commit/91904e908e64d913c3eafb09984c7f02bd6c3b99))
* **deps:** bump the npm group with 7 updates ([#185](https://github.com/inference-gateway/opentask/issues/185)) ([efc4df6](https://github.com/inference-gateway/opentask/commit/efc4df633c4c19126f1f631548e17bb6f0330a79))
* **deps:** update infer-action to version 0.51.9 ([5d84b7d](https://github.com/inference-gateway/opentask/commit/5d84b7d3d2d921a65db501cb0e2e3468ea260ffe))

## [1.15.0](https://github.com/inference-gateway/opentask/compare/v1.14.1...v1.15.0) (2026-09-17)

### ✨ Features

* **sidepanel:** attach files and images to the composer ([#179](https://github.com/inference-gateway/opentask/issues/179)) ([12424e2](https://github.com/inference-gateway/opentask/commit/12424e2d1c3571fba92f582ab665ecda7b9047c7))
* **sidepanel:** show attached images as larger thumbnail tiles ([#180](https://github.com/inference-gateway/opentask/issues/180)) ([3177ab5](https://github.com/inference-gateway/opentask/commit/3177ab5d26e6897dde110cf822a2832c9bee3cfe))

### 🐛 Bug Fixes

* **bridge:** show the active conversation in the dropdown ([#183](https://github.com/inference-gateway/opentask/issues/183)) ([fc941ab](https://github.com/inference-gateway/opentask/commit/fc941ab7f38244f9316a40d624d576ed2447d59e))

### 🔧 Miscellaneous

* **deps:** bump infer-action to v0.51.5 ([#181](https://github.com/inference-gateway/opentask/issues/181)) ([37a0aa6](https://github.com/inference-gateway/opentask/commit/37a0aa6082b5254f304b09ae7cf3defa9aaf36fe))
* update flox dependencies ([614b31e](https://github.com/inference-gateway/opentask/commit/614b31eae5bc8affb69c552d160381e52ba0b4b3))

## [1.14.1](https://github.com/inference-gateway/opentask/compare/v1.14.0...v1.14.1) (2026-09-14)

### 🐛 Bug Fixes

* **sidepanel:** focus the approval prompt so a/d shortcuts work ([#178](https://github.com/inference-gateway/opentask/issues/178)) ([134f287](https://github.com/inference-gateway/opentask/commit/134f28783025f11e765ff8b0fe6ed2e83d5d1d67))

## [1.14.0](https://github.com/inference-gateway/opentask/compare/v1.13.2...v1.14.0) (2026-09-14)

### ✨ Features

* **sidepanel:** a/d keyboard shortcuts for tool-approval prompt ([#174](https://github.com/inference-gateway/opentask/issues/174)) ([f7d4a3e](https://github.com/inference-gateway/opentask/commit/f7d4a3e16c286bc137d31a3cb0662f0f999235a1))

### 📚 Documentation

* condense AGENTS.md to the agents.md standard ([#168](https://github.com/inference-gateway/opentask/issues/168)) ([c154885](https://github.com/inference-gateway/opentask/commit/c1548859a631c7c17332fe13b051a718de6abd36))

### 🔧 Miscellaneous

* **deps:** bump inference-gateway/infer-action ([#169](https://github.com/inference-gateway/opentask/issues/169)) ([73582ec](https://github.com/inference-gateway/opentask/commit/73582ec5c36ace4f76aca534a3548146fae864bf))
* **deps:** bump inference-gateway/infer-action ([#171](https://github.com/inference-gateway/opentask/issues/171)) ([0158803](https://github.com/inference-gateway/opentask/commit/0158803396f59abdab554406f4e5747edb912edf))
* **deps:** bump the npm group across 1 directory with 5 updates ([#170](https://github.com/inference-gateway/opentask/issues/170)) ([7344342](https://github.com/inference-gateway/opentask/commit/73443421d08d9916a767526044806ba30f1dd8c7))
* **deps:** bump the npm group with 4 updates ([#172](https://github.com/inference-gateway/opentask/issues/172)) ([c84c0c3](https://github.com/inference-gateway/opentask/commit/c84c0c380dd4691ff1db7ef8528b2b6c0b944aa6))
* **deps:** update infer-action version to 0.50.5 ([9d04f38](https://github.com/inference-gateway/opentask/commit/9d04f3889b70e5f94ece6d87d89d7bc9e41bf705))

## [1.13.2](https://github.com/inference-gateway/opentask/compare/v1.13.1...v1.13.2) (2026-08-28)

### 🐛 Bug Fixes

* stop Refine and Init from shadowing the repo DEFAULT_MODEL ([#166](https://github.com/inference-gateway/opentask/issues/166)) ([0031bfe](https://github.com/inference-gateway/opentask/commit/0031bfe46ff1138fb8564dde229d123973e4cb3d))

### 🔧 Miscellaneous

* **deps:** bump infer-action to v0.50.2 ([#165](https://github.com/inference-gateway/opentask/issues/165)) ([6a2bb9a](https://github.com/inference-gateway/opentask/commit/6a2bb9ac75539ae38a53fefbc24217eefbb4d8b9))

## [1.13.1](https://github.com/inference-gateway/opentask/compare/v1.13.0...v1.13.1) (2026-08-28)

### 🐛 Bug Fixes

* clear running state on CLI interrupted frame ([#164](https://github.com/inference-gateway/opentask/issues/164)) ([ab5deb9](https://github.com/inference-gateway/opentask/commit/ab5deb918462d0536fd702000b900d75d8a9e6ce))
* handle bridge reconnection and repo loading ([ab2e695](https://github.com/inference-gateway/opentask/commit/ab2e695a5aec62188c2c3db1d699de5c518588a4))
* keep the CLI bridge alive with JSON pings and idle-disconnect after 5min ([#159](https://github.com/inference-gateway/opentask/issues/159)) ([b23359e](https://github.com/inference-gateway/opentask/commit/b23359e228e170e92ad0fc3678f2f1afee2003ae))
* surface injected-script errors in bridge browser commands ([#163](https://github.com/inference-gateway/opentask/issues/163)) ([751a7db](https://github.com/inference-gateway/opentask/commit/751a7db568d51f435fbce22dfc6a22f84144a8da)), closes [#157](https://github.com/inference-gateway/opentask/issues/157)

### 👷 CI

* bump infer-action to v0.50.0 ([#161](https://github.com/inference-gateway/opentask/issues/161)) ([635544c](https://github.com/inference-gateway/opentask/commit/635544c2796213fb8f957b6787cdb612e2b287bd))

### 🔧 Miscellaneous

* **deps:** bump flox deps ([b002eb5](https://github.com/inference-gateway/opentask/commit/b002eb53962d0434eeb00623a4f798f2aac11b69))
* **deps:** bump infer-action to v0.50.1 ([#162](https://github.com/inference-gateway/opentask/issues/162)) ([82d6fc3](https://github.com/inference-gateway/opentask/commit/82d6fc3ff646691a5d0080bd028b35dc2ce203cb))
* **deps:** update flox env dependencies ([4a4b421](https://github.com/inference-gateway/opentask/commit/4a4b421bfc79eb7241ae1fd3770b3e6aa12646ef))

## [1.13.0](https://github.com/inference-gateway/opentask/compare/v1.12.1...v1.13.0) (2026-08-26)

### ✨ Features

* route GitHub access through the infer CLI bridge and reconcile installs idempotently ([#156](https://github.com/inference-gateway/opentask/issues/156)) ([3845563](https://github.com/inference-gateway/opentask/commit/384556335996a573858961269361b4e97d848993)), references [inference-gateway/cli#1111](https://github.com/inference-gateway/cli/issues/1111) [inference-gateway/cli#1111](https://github.com/inference-gateway/cli/issues/1111)

### 📚 Documentation

* **skill:** fold infer-action workflow authoring into the opentask skill ([#158](https://github.com/inference-gateway/opentask/issues/158)) ([3f6fdeb](https://github.com/inference-gateway/opentask/commit/3f6fdeb21ae8fd75818d872f3bd682a1fec4d150))

## [1.12.1](https://github.com/inference-gateway/opentask/compare/v1.12.0...v1.12.1) (2026-08-21)

### 🔧 Miscellaneous

* **deps:** bump infer-action to v0.49.0 ([#152](https://github.com/inference-gateway/opentask/issues/152)) ([acb7d8a](https://github.com/inference-gateway/opentask/commit/acb7d8a728e59d107213446895750651911e9699))
* **deps:** bump infer-action to v0.49.2 ([#154](https://github.com/inference-gateway/opentask/issues/154)) ([640e819](https://github.com/inference-gateway/opentask/commit/640e819291385dd2e737084c8ec62d5b4da6b075))
* **deps:** bump the npm group with 2 updates ([#153](https://github.com/inference-gateway/opentask/issues/153)) ([3661cac](https://github.com/inference-gateway/opentask/commit/3661cac2d1816a95dba3189f5db3c715f90d0de1))
* update infer to v0.174.0 ([1d0a4ea](https://github.com/inference-gateway/opentask/commit/1d0a4eadad15c27a3ec976f5422a67b152e10e82))

## [1.12.0](https://github.com/inference-gateway/opentask/compare/v1.11.0...v1.12.0) (2026-08-17)

### ✨ Features

* **sidepanel:** skills dropdown with per-source colors ([#151](https://github.com/inference-gateway/opentask/issues/151)) ([b764b94](https://github.com/inference-gateway/opentask/commit/b764b94045b6a439512eab764cafe32d4e654054))

### 🔧 Miscellaneous

* drop "for GitHub" branding, broaden to browser-use ([#149](https://github.com/inference-gateway/opentask/issues/149)) ([885ec3d](https://github.com/inference-gateway/opentask/commit/885ec3d3fc7f749ec488d24aab20858f9fe8e908))

## [1.11.0](https://github.com/inference-gateway/opentask/compare/v1.10.0...v1.11.0) (2026-08-16)

### ✨ Features

* **bridge:** add screenshot and tabs browser commands ([#144](https://github.com/inference-gateway/opentask/issues/144)) ([43589ef](https://github.com/inference-gateway/opentask/commit/43589efc6247d64b1b5c0839232b70787487a301))
* **sidepanel:** add conversation picker to resume CLI conversations ([#146](https://github.com/inference-gateway/opentask/issues/146)) ([#147](https://github.com/inference-gateway/opentask/issues/147)) ([f1050a4](https://github.com/inference-gateway/opentask/commit/f1050a4b77137083929fe1f7d1e510aacabc5966))
* **sidepanel:** add working loader and render generated images ([#145](https://github.com/inference-gateway/opentask/issues/145)) ([c3cb4dd](https://github.com/inference-gateway/opentask/commit/c3cb4dd8046a37a154d20192f3918ac8fd99eb9f)), references [inference-gateway/cli#1066](https://github.com/inference-gateway/cli/issues/1066)
* strip ANSI codes from panel messages ([14585f2](https://github.com/inference-gateway/opentask/commit/14585f2fd0b8087286fe4d4adbc9fb9e9e6996ad))
* use active tab when no controlled tab ([8c43f63](https://github.com/inference-gateway/opentask/commit/8c43f6359bd726b718a439842e5e27a118f8faf3))

### 🔧 Miscellaneous

* **deps:** update infer to v0.173.0 ([e78c929](https://github.com/inference-gateway/opentask/commit/e78c929ae927211113e0065d176ecd47e8b08e93))

## [1.10.0](https://github.com/inference-gateway/opentask/compare/v1.9.2...v1.10.0) (2026-08-15)

### ✨ Features

* add CLI browser bridge with live conversation sidepanel ([#142](https://github.com/inference-gateway/opentask/issues/142)) ([569068e](https://github.com/inference-gateway/opentask/commit/569068ec1b818b0ae31d8b39880c8cb0ccff3808))

### ♻️ Improvements

* offload language toolchains to infer-action ([a0d97ce](https://github.com/inference-gateway/opentask/commit/a0d97cebf8c59e49421e93851c8e644db3a35015))

### 🔧 Miscellaneous

* **deps:** bump infer-action to v0.47.0 ([#138](https://github.com/inference-gateway/opentask/issues/138)) ([f5a3fed](https://github.com/inference-gateway/opentask/commit/f5a3fede5c045346f0057c783533508e5c17180b))
* **deps:** bump infer-action to v0.48.0 ([#139](https://github.com/inference-gateway/opentask/issues/139)) ([9493c99](https://github.com/inference-gateway/opentask/commit/9493c99bfee6f9ebf5362ba887a6698ed7642662))
* **deps:** bump infer-action to v0.48.1 ([#140](https://github.com/inference-gateway/opentask/issues/140)) ([488c766](https://github.com/inference-gateway/opentask/commit/488c766dfc9756705d8de4c057230adabacb93be))
* **deps:** update lucide-react requirement from ^1.28.0 to ^1.31.0 in the npm group ([#143](https://github.com/inference-gateway/opentask/issues/143)) ([bfb484a](https://github.com/inference-gateway/opentask/commit/bfb484adf5ae911d89d1c11580bb478b130b7177))

## [1.9.2](https://github.com/inference-gateway/opentask/compare/v1.9.1...v1.9.2) (2026-08-11)

### 🔧 Miscellaneous

* **deps:** bump infer-action to v0.46.4 ([#137](https://github.com/inference-gateway/opentask/issues/137)) ([3655b1e](https://github.com/inference-gateway/opentask/commit/3655b1e94c77cf1666ee66132c45bf679a4a4277))

## [1.9.1](https://github.com/inference-gateway/opentask/compare/v1.9.0...v1.9.1) (2026-08-10)

### 🔧 Miscellaneous

* **deps:** bump infer-action to v0.46.3 ([#136](https://github.com/inference-gateway/opentask/issues/136)) ([e843566](https://github.com/inference-gateway/opentask/commit/e843566e69fcea50beac57687c079213bfc5899c))

## [1.9.0](https://github.com/inference-gateway/opentask/compare/v1.8.2...v1.9.0) (2026-08-10)

### ✨ Features

* **options:** add per-section restore-defaults buttons for prompts ([#135](https://github.com/inference-gateway/opentask/issues/135)) ([6d4849d](https://github.com/inference-gateway/opentask/commit/6d4849d5ccf672dce299d23af8b980ab7d981a44))

## [1.8.2](https://github.com/inference-gateway/opentask/compare/v1.8.1...v1.8.2) (2026-08-10)

### 🐛 Bug Fixes

* **infer:** fix board lifecycle in template models.ts - set QA after PR opened, not Done ([#134](https://github.com/inference-gateway/opentask/issues/134)) ([aae050e](https://github.com/inference-gateway/opentask/commit/aae050e3e40d0b3af4aaed7b7e0a8290d2b52bad))
* **infer:** set board status to QA after PR opened, not Done ([#133](https://github.com/inference-gateway/opentask/issues/133)) ([55476a7](https://github.com/inference-gateway/opentask/commit/55476a7883b5a2e120cee8da6d8ca9e8df747fd1))

## [1.8.1](https://github.com/inference-gateway/opentask/compare/v1.8.0...v1.8.1) (2026-08-08)

### 🐛 Bug Fixes

* **install:** wire reviewInline toggle into generated workflow template ([#130](https://github.com/inference-gateway/opentask/issues/130)) ([9a4a260](https://github.com/inference-gateway/opentask/commit/9a4a26065f916c61ab6624b7c93d25f3ed66d46d))

### 🔧 Miscellaneous

* **deps:** bump infer-action to v0.46.2 ([#131](https://github.com/inference-gateway/opentask/issues/131)) ([b95b43e](https://github.com/inference-gateway/opentask/commit/b95b43e392a85f0bbbcc9a3c574a3bcba7b4218e))

## [1.8.0](https://github.com/inference-gateway/opentask/compare/v1.7.1...v1.8.0) (2026-08-08)

### ✨ Features

* **deps:** add rustup to Rust allow list for cargo miri support ([#128](https://github.com/inference-gateway/opentask/issues/128)) ([b8f2b4a](https://github.com/inference-gateway/opentask/commit/b8f2b4a121eb58189a5dceb24e853d1d32f657f8)), closes [#127](https://github.com/inference-gateway/opentask/issues/127)
* **options:** move Install models from Prompts tab to new Models tab ([#126](https://github.com/inference-gateway/opentask/issues/126)) ([77f3b69](https://github.com/inference-gateway/opentask/commit/77f3b69f34c74330ded9ed9a2fbf07ea1c4354a3))
* **workflow:** add review-inline toggle for inline PR review comments ([#125](https://github.com/inference-gateway/opentask/issues/125)) ([8365e96](https://github.com/inference-gateway/opentask/commit/8365e96050cf11b27a589f80b0805592c358b1c4))

## [1.7.1](https://github.com/inference-gateway/opentask/compare/v1.7.0...v1.7.1) (2026-08-07)

### 🔧 Miscellaneous

* **deps:** bump infer-action to v0.46.1 ([#122](https://github.com/inference-gateway/opentask/issues/122)) ([a14a0d7](https://github.com/inference-gateway/opentask/commit/a14a0d7929c8a2c85b1cd0e556ec8611d86dd9cd))

## [1.7.0](https://github.com/inference-gateway/opentask/compare/v1.6.4...v1.7.0) (2026-08-07)

### ✨ Features

* add opentask skill at .agents/skills/opentask/ ([#121](https://github.com/inference-gateway/opentask/issues/121)) ([acec02d](https://github.com/inference-gateway/opentask/commit/acec02d9cfa1c62952be261f6ff24ecc6eee8584))

### 🔧 Miscellaneous

* rename ollama_cloud/deepseek-v4-flash to ollama_cloud/deepseek-v4-flash:preview ([3d67cff](https://github.com/inference-gateway/opentask/commit/3d67cff3dd1058f01d308611f7de58d8f0388fc9))

## [1.6.4](https://github.com/inference-gateway/opentask/compare/v1.6.3...v1.6.4) (2026-08-05)

### 🐛 Bug Fixes

* **workflow:** grant bash allowlist entries for enabled language dependencies ([#119](https://github.com/inference-gateway/opentask/issues/119)) ([9f2f852](https://github.com/inference-gateway/opentask/commit/9f2f852186eb8efa3851300aca6543b06da6f850))

## [1.6.3](https://github.com/inference-gateway/opentask/compare/v1.6.2...v1.6.3) (2026-08-05)

### 🐛 Bug Fixes

* **ui:** close tasks popover on successful submission ([#118](https://github.com/inference-gateway/opentask/issues/118)) ([7fe4734](https://github.com/inference-gateway/opentask/commit/7fe47344e026ef0107a00301fa191f38e99b5314))

### 🔧 Miscellaneous

* **deps:** bump infer-action from v0.44.4 to v0.45.0 ([#117](https://github.com/inference-gateway/opentask/issues/117)) ([e87ddf3](https://github.com/inference-gateway/opentask/commit/e87ddf3a8d76d1e314a09cd1fc1a9f36df103b60))

## [1.6.2](https://github.com/inference-gateway/opentask/compare/v1.6.1...v1.6.2) (2026-08-05)

### 🐛 Bug Fixes

* rename infer to opentask ([f13d32c](https://github.com/inference-gateway/opentask/commit/f13d32c53d82b659ba63c161c436ab9fe6aca24f))

### 👷 CI

* add arduino/setup-task@v3.0.0 with repo-token to CI workflow ([#114](https://github.com/inference-gateway/opentask/issues/114)) ([41a04fe](https://github.com/inference-gateway/opentask/commit/41a04feab1c9a2c2c6d319924d9e2c782f3ebe9a))
* sync OpenTask Agent workflow ([#115](https://github.com/inference-gateway/opentask/issues/115)) ([6f032b9](https://github.com/inference-gateway/opentask/commit/6f032b92aef47d4365ca10e69a24145bb4fc2c11))

## [1.6.1](https://github.com/inference-gateway/opentask/compare/v1.6.0...v1.6.1) (2026-08-05)

### 🐛 Bug Fixes

* debug value in generated workflow is a string, should be a boolean ([#112](https://github.com/inference-gateway/opentask/issues/112)) ([542e50a](https://github.com/inference-gateway/opentask/commit/542e50a3c5766f9c864934f50a85830021e59562))

### 🔧 Miscellaneous

* rename infer job to opentask and fix ci.yml permissions ([#111](https://github.com/inference-gateway/opentask/issues/111)) ([f16a1d4](https://github.com/inference-gateway/opentask/commit/f16a1d4c1422f5c3a1613c40615dfa4d408deb4c))

## [1.6.0](https://github.com/inference-gateway/opentask/compare/v1.5.1...v1.6.0) (2026-08-05)

### ✨ Features

* bump infer-action to v0.44.4 and add agents workflow_dispatch input ([#108](https://github.com/inference-gateway/opentask/issues/108)) ([d90dff6](https://github.com/inference-gateway/opentask/commit/d90dff670e5616249f140880c7fc6502fd4cb204))

### 🐛 Bug Fixes

* **ci:** update release.yml ([026bf60](https://github.com/inference-gateway/opentask/commit/026bf60487e9160e01ccba1120a8eea85ab8460f))

## [1.5.1](https://github.com/inference-gateway/opentask/compare/v1.5.0...v1.5.1) (2026-08-04)

### 🔧 Miscellaneous

* **deps:** bump infer-action from v0.44.0 to v0.44.2 ([#107](https://github.com/inference-gateway/opentask/issues/107)) ([cbe3643](https://github.com/inference-gateway/opentask/commit/cbe3643af41b6b50a4f5b2d5fd9b25283a84af51))

## [1.5.0](https://github.com/inference-gateway/opentask/compare/v1.4.6...v1.5.0) (2026-08-04)

### ✨ Features

* bump infer-action to v0.43.1, expose vision/image models, group llamacpp keys with providers ([#101](https://github.com/inference-gateway/opentask/issues/101)) ([91f0cb3](https://github.com/inference-gateway/opentask/commit/91f0cb3e31e0fecae9245dff665a9297fada4412))

### ♻️ Improvements

* **models:** move debug to top of with: block in workflowYaml template ([#102](https://github.com/inference-gateway/opentask/issues/102)) ([80dcd3b](https://github.com/inference-gateway/opentask/commit/80dcd3be92532746769518a80f95f837ad162ab7))

### 👷 CI

* sync OpenTask Agent workflow ([#105](https://github.com/inference-gateway/opentask/issues/105)) ([7cfe6d6](https://github.com/inference-gateway/opentask/commit/7cfe6d6383de164b2701b1acbe6e6c0ceaec51c3))
* sync OpenTask Agent workflow ([#106](https://github.com/inference-gateway/opentask/issues/106)) ([e6ec950](https://github.com/inference-gateway/opentask/commit/e6ec9506642a6f2a02a49b2b5eccb7cd914c1b66))
* upgrade infer-action version and modify inputs ([0ee5d4c](https://github.com/inference-gateway/opentask/commit/0ee5d4ca000d02ee9140538530ab55d5d0090159))

### 🔧 Miscellaneous

* change debug value to string in tasks.yml ([e503831](https://github.com/inference-gateway/opentask/commit/e5038312bd11898e66890b0a3421c2a8e484780d))
* **deps:** bump infer-action template from v0.43.1 to v0.44.0 ([#104](https://github.com/inference-gateway/opentask/issues/104)) ([5408788](https://github.com/inference-gateway/opentask/commit/5408788bd152b4c0b4916528fac5512454fc2825))
* **deps:** bump the npm group with 4 updates ([#100](https://github.com/inference-gateway/opentask/issues/100)) ([287a9c2](https://github.com/inference-gateway/opentask/commit/287a9c23e194a1c5a3b736b0bdcbee9e72ae8977))
* enable debug mode in inference-gateway action ([6f13d1d](https://github.com/inference-gateway/opentask/commit/6f13d1d7ef4957793e267182d326fa3fcd60bfcb))
* group dependabot updates to reduce PR noise ([#99](https://github.com/inference-gateway/opentask/issues/99)) ([c89901b](https://github.com/inference-gateway/opentask/commit/c89901bca738cb24d9a00c058b2615fb428f8521))

## [1.4.6](https://github.com/inference-gateway/opentask/compare/v1.4.5...v1.4.6) (2026-08-02)

### 🐛 Bug Fixes

* **caret:** remove incorrect scroll subtraction in caretPosition ([#97](https://github.com/inference-gateway/opentask/issues/97)) ([ce38fb1](https://github.com/inference-gateway/opentask/commit/ce38fb15d8e196675a9e7d04af0853be9607d568))
* **models:** remove 'body refined' from board Done condition ([#98](https://github.com/inference-gateway/opentask/issues/98)) ([8ee9e84](https://github.com/inference-gateway/opentask/commit/8ee9e844b0ddbdfc6d15b26475edb311417a6d7f))

## [1.4.5](https://github.com/inference-gateway/opentask/compare/v1.4.4...v1.4.5) (2026-08-02)

### 🐛 Bug Fixes

* render secret-name client id as a secrets reference ([#94](https://github.com/inference-gateway/opentask/issues/94)) ([ab82480](https://github.com/inference-gateway/opentask/commit/ab824809e3ae35cd08234e08c37c173157dc4477))

## [1.4.4](https://github.com/inference-gateway/opentask/compare/v1.4.3...v1.4.4) (2026-08-02)

### 🐛 Bug Fixes

* install on empty repos and surface GitHub's error reason ([#93](https://github.com/inference-gateway/opentask/issues/93)) ([7e43977](https://github.com/inference-gateway/opentask/commit/7e439777ecb1ecd67c9f90c2cc917570ded1f950)), closes [#91](https://github.com/inference-gateway/opentask/issues/91)

## [1.4.3](https://github.com/inference-gateway/opentask/compare/v1.4.2...v1.4.3) (2026-08-02)

### 🐛 Bug Fixes

* guard against crash on empty repos with no commits ([#91](https://github.com/inference-gateway/opentask/issues/91)) ([f3638db](https://github.com/inference-gateway/opentask/commit/f3638db342d51e011899c196c1516ec6022d5072))

### 🔧 Miscellaneous

* **deps:** bump infer-action from v0.39.0/v0.42.1 to v0.42.2 ([#92](https://github.com/inference-gateway/opentask/issues/92)) ([d6263b4](https://github.com/inference-gateway/opentask/commit/d6263b49f14e55874d4106f12191b95d54490181))

## [1.4.2](https://github.com/inference-gateway/opentask/compare/v1.4.1...v1.4.2) (2026-08-01)

### 🔧 Miscellaneous

* bump infer-action to v0.39.0 ([#88](https://github.com/inference-gateway/opentask/issues/88)) ([55411ee](https://github.com/inference-gateway/opentask/commit/55411eed5a12ca8c86958604eb3317c82a0c6acf))
* **deps:** bump infer-action in templates from v0.38.0 to v0.42.1 ([#89](https://github.com/inference-gateway/opentask/issues/89)) ([a7f2081](https://github.com/inference-gateway/opentask/commit/a7f2081d8607abde379d46fda4bf39007075fbfc))

## [1.4.1](https://github.com/inference-gateway/opentask/compare/v1.4.0...v1.4.1) (2026-07-28)

### 🐛 Bug Fixes

* **ci:** update maintainer app ID to client ID in workflows and documentation ([137fa0f](https://github.com/inference-gateway/opentask/commit/137fa0fc994edc88889d69fe01dfc428ae8d093f))

### 🔧 Miscellaneous

* **deps:** bump infer-action from v0.37.1 to v0.38.0 ([#86](https://github.com/inference-gateway/opentask/issues/86)) ([75ba6bd](https://github.com/inference-gateway/opentask/commit/75ba6bdf64bb6b6ba10daa3eeac8bb8113406e0d))
* **deps:** bump inference-gateway/infer-action from v0.36.0 to v0.37.1 ([#85](https://github.com/inference-gateway/opentask/issues/85)) ([b35f790](https://github.com/inference-gateway/opentask/commit/b35f790760b35b22046ffec2578769fccbffe172))

## [1.4.0](https://github.com/inference-gateway/opentask/compare/v1.3.0...v1.4.0) (2026-07-26)

### ✨ Features

* dedicated refine system prompt, editable refine prompt, debug toggle ([#76](https://github.com/inference-gateway/opentask/issues/76)) ([97b7832](https://github.com/inference-gateway/opentask/commit/97b78323498138d3f86408ce243ff9f00cb41dc6))
* **popup:** on-demand RunPod GPU provisioning with llama.cpp model deploy ([#81](https://github.com/inference-gateway/opentask/issues/81)) ([155922f](https://github.com/inference-gateway/opentask/commit/155922faa12d56ae356e95b8daabe6ca964f2231))

### ♻️ Improvements

* **options:** move Agents tab from frontend popover to options page ([#80](https://github.com/inference-gateway/opentask/issues/80)) ([d3b4c60](https://github.com/inference-gateway/opentask/commit/d3b4c6071bae01c6c0bd692b852ec70b501d2cb6))
* **options:** rename Agent tab to Orchestrator ([#78](https://github.com/inference-gateway/opentask/issues/78)) ([04222e5](https://github.com/inference-gateway/opentask/commit/04222e541dc3fca2859319086ba7a81ce66a22a4))

### 👷 CI

* sync OpenTask Agent workflow ([#74](https://github.com/inference-gateway/opentask/issues/74)) ([534176c](https://github.com/inference-gateway/opentask/commit/534176c364f8c45625f8b1419f43bcab0c7ea7a7))
* sync OpenTask Agent workflow ([#75](https://github.com/inference-gateway/opentask/issues/75)) ([b1728b8](https://github.com/inference-gateway/opentask/commit/b1728b8c258f8cf3f2385410d0aea91d7564807d))
* sync OpenTask Agent workflow ([#82](https://github.com/inference-gateway/opentask/issues/82)) ([8619a9f](https://github.com/inference-gateway/opentask/commit/8619a9f7a2e96257a09b01d1ad61645792307bc1))
* sync OpenTask Agent workflow ([#83](https://github.com/inference-gateway/opentask/issues/83)) ([4c209cb](https://github.com/inference-gateway/opentask/commit/4c209cbf4c3e1134ffe16c62e9ea174c055dcf6a))

## [1.3.0](https://github.com/inference-gateway/opentask/compare/v1.2.1...v1.3.0) (2026-07-26)

### ✨ Features

* add Dependencies tab for common CI tool/runtime setup ([#71](https://github.com/inference-gateway/opentask/issues/71)) ([3a975e6](https://github.com/inference-gateway/opentask/commit/3a975e60a85282a804f53049fc7812fa8e05fca7))
* make workflow system-instructions prompt editable ([#69](https://github.com/inference-gateway/opentask/issues/69)) ([e4fcdcd](https://github.com/inference-gateway/opentask/commit/e4fcdcdf5b4a5577ee8fece7669271823fe89d99))
* rebuild options and popup UI on shadcn components ([#67](https://github.com/inference-gateway/opentask/issues/67)) ([6acc3a8](https://github.com/inference-gateway/opentask/commit/6acc3a8293ec32ddc513c9c28c99f1032ca4e4dc))

### ♻️ Improvements

* correct punctuation in comments and text across multiple files ([ac11383](https://github.com/inference-gateway/opentask/commit/ac113833a0af6b4bed23fd10bf4cd355bc357462))

### 🔧 Miscellaneous

* sync OpenTask Agent workflow ([#68](https://github.com/inference-gateway/opentask/issues/68)) ([0edbc6a](https://github.com/inference-gateway/opentask/commit/0edbc6a0f943963b0b268496c6393d062660ac50))

## [1.2.1](https://github.com/inference-gateway/opentask/compare/v1.2.0...v1.2.1) (2026-07-26)

### ♻️ Improvements

* improve owner selection in options ([8a28a89](https://github.com/inference-gateway/opentask/commit/8a28a899c6bc9985fcf40b6929b6462daeeae2a6))
* simplify caching logic in getSkills ([7577d53](https://github.com/inference-gateway/opentask/commit/7577d53674bd981587b4d50e642094f902e00d8e))

### 📚 Documentation

* update README to reflect current codebase state ([#66](https://github.com/inference-gateway/opentask/issues/66)) ([34b380e](https://github.com/inference-gateway/opentask/commit/34b380ef82bea3d2bd9cdcce097016329b651774))

### 🔧 Miscellaneous

* bump infer-action to v0.35.2 ([#65](https://github.com/inference-gateway/opentask/issues/65)) ([9ce8b44](https://github.com/inference-gateway/opentask/commit/9ce8b44ff2e458b946f2f625dfa05b716bd70f4d))

## [1.2.0](https://github.com/inference-gateway/opentask/compare/v1.1.0...v1.2.0) (2026-07-26)

### ✨ Features

* add configurable workflow job timeout ([66365bc](https://github.com/inference-gateway/opentask/commit/66365bce511489600a7b4530bbe5b26c98b58f55))
* add per-owner bot configuration ([52aceaa](https://github.com/inference-gateway/opentask/commit/52aceaa353dbebd07ceeb5a5a770fb392fa0d655))
* add project initialization scaffold ([d6bb78b](https://github.com/inference-gateway/opentask/commit/d6bb78bcbd63d65a9a73683f586b954a6ac62fac))
* anchor palette to caret position ([379294c](https://github.com/inference-gateway/opentask/commit/379294c28c6b8d2dc361e8a402cc43f35fa3a08b))
* **options:** add Create GitHub App button and toggle-style checkboxes ([4f57cf3](https://github.com/inference-gateway/opentask/commit/4f57cf37315db6054e87f82f32c1d37f8c96ee6c))
* **options:** add Create token button prefilling fine-grained PAT ([cd6c0a9](https://github.com/inference-gateway/opentask/commit/cd6c0a905cf9f94f6e02bf3010d4a9fd20cf2de7))
* support per-owner personal access tokens ([17b9e31](https://github.com/inference-gateway/opentask/commit/17b9e3188ab467d3f204848ff6c5622348779c54))
* **ui:** add dark theme support for options page and toolbar popup ([#61](https://github.com/inference-gateway/opentask/issues/61)) ([f2899b7](https://github.com/inference-gateway/opentask/commit/f2899b738cb535c22b15f091c06fbb165c552f36))

### ♻️ Improvements

* rename Infer Agent to OpenTask Agent ([0e30b87](https://github.com/inference-gateway/opentask/commit/0e30b876656e63dba5054e3397f4de10fcf350f5))
* rename Infer references to OpenTask ([67bea00](https://github.com/inference-gateway/opentask/commit/67bea00140227bd9bd13261b24c5d4441bcf7232))
* update directive references from [@infer](https://github.com/infer) to [@opentask](https://github.com/opentask) across documentation and code ([eded6c6](https://github.com/inference-gateway/opentask/commit/eded6c6f1ffec8dc3f9ba3ac27c73750d201defd))

### 🐛 Bug Fixes

* **docs:** standardize punctuation in Safari listing and background documentation ([c8563dd](https://github.com/inference-gateway/opentask/commit/c8563dd16fe760c560142f18f1df711753fb7e7c))
* **task:** allow refine to also update issue title ([#60](https://github.com/inference-gateway/opentask/issues/60)) ([0cc8aae](https://github.com/inference-gateway/opentask/commit/0cc8aae5b2bbd3a34416a9df42af37c18227690e))
* **ui:** apply light theme background when light theme is selected and saved ([#62](https://github.com/inference-gateway/opentask/issues/62)) ([34ee3d1](https://github.com/inference-gateway/opentask/commit/34ee3d1c845cf1070700773d72cc6caf26ac0448))
* **ui:** apply light theme to page background, not just inputs ([529be23](https://github.com/inference-gateway/opentask/commit/529be23ea2d3226ca8bc8a9b0a7148320c093f2a))

### 🔧 Miscellaneous

* bump infer-action to v0.35.1 ([#64](https://github.com/inference-gateway/opentask/issues/64)) ([4ace8a6](https://github.com/inference-gateway/opentask/commit/4ace8a6228bde2c35f45c78755d74a9d9cfde2b0))
* **deps:** bump infer-action from v0.34.6 to v0.35.0 ([#58](https://github.com/inference-gateway/opentask/issues/58)) ([d86f4c8](https://github.com/inference-gateway/opentask/commit/d86f4c8af7f120ef30813b0a38267657d47382f0))
* **options:** rename 'GitHub Comment Helper' to 'OpenTask settings' ([#63](https://github.com/inference-gateway/opentask/issues/63)) ([a113d3e](https://github.com/inference-gateway/opentask/commit/a113d3e65fd1091af4303e5b43a9ea0561eb907a))

## [1.1.0](https://github.com/inference-gateway/opentask/compare/v1.0.2...v1.1.0) (2026-07-25)

### ✨ Features

* add agents section to the extension backend ([#55](https://github.com/inference-gateway/opentask/issues/55)) ([6db0a74](https://github.com/inference-gateway/opentask/commit/6db0a746eb935cc37436c4884d7cdeae9e29a555))
* add Infer Agent workflow ([#49](https://github.com/inference-gateway/opentask/issues/49)) ([eac5eed](https://github.com/inference-gateway/opentask/commit/eac5eeda1e5268aad52257965a136ce1114b0c6a))
* add Infer Agent workflow ([#52](https://github.com/inference-gateway/opentask/issues/52)) ([a6ff533](https://github.com/inference-gateway/opentask/commit/a6ff533471a40da5ffd917bd4df202c6a8782426))
* track issues on their project board via installed workflow ([#48](https://github.com/inference-gateway/opentask/issues/48)) ([d3768ca](https://github.com/inference-gateway/opentask/commit/d3768cab6b7ef3653ab1b7f248f559f887b3a6c6)), closes [#42](https://github.com/inference-gateway/opentask/issues/42)

### 🐛 Bug Fixes

* disable plugins by default and correct plugin repos ([#50](https://github.com/inference-gateway/opentask/issues/50)) ([#51](https://github.com/inference-gateway/opentask/issues/51)) ([97655b7](https://github.com/inference-gateway/opentask/commit/97655b743a07e1fd507f34a046ce68245d42eba2))
* include enabled plugin skills in ! auto-complete menu ([#54](https://github.com/inference-gateway/opentask/issues/54)) ([4bf720f](https://github.com/inference-gateway/opentask/commit/4bf720fa105de79cf25e56f19be1902ac6d013de))
* namespace plugin skills as <plugin>:<skill> in autocomplete ([5291f15](https://github.com/inference-gateway/opentask/commit/5291f1543cda38e819afef33308e733717f4fa5a))

## [1.0.2](https://github.com/inference-gateway/opentask/compare/v1.0.1...v1.0.2) (2026-07-25)

### ♻️ Improvements

* rename extension from 'Inference Gateway for GitHub' to 'OpenTask for GitHub' ([#47](https://github.com/inference-gateway/opentask/issues/47)) ([42c2a4e](https://github.com/inference-gateway/opentask/commit/42c2a4e133f71000324fa343a8aad4742d5dd714))

## [1.0.1](https://github.com/inference-gateway/opentask/compare/v1.0.0...v1.0.1) (2026-07-25)

### 🐛 Bug Fixes

* **refine:** prevent multiple refine clicks, show permanent success state ([#45](https://github.com/inference-gateway/opentask/issues/45)) ([cc11d54](https://github.com/inference-gateway/opentask/commit/cc11d54882b556d3db6f4a6b057296fe7bd49ac2))

## 1.0.0 (2026-07-25)

### ✨ Features

* add infer-action plugins support to generated workflow ([#43](https://github.com/inference-gateway/opentask/issues/43)) ([4fba8fb](https://github.com/inference-gateway/opentask/commit/4fba8fb9897ba865a6e0c7c74cbce9bd10e2090f))

### 🔧 Miscellaneous

* first commit ([6b568b8](https://github.com/inference-gateway/opentask/commit/6b568b81c01782e62a80f62770228044ec2f2aef))

## [0.4.0](https://github.com/inference-gateway/opentask/compare/v0.3.0...v0.4.0) (2026-07-25)

### ✨ Features

* add Infer Agent workflow ([#35](https://github.com/inference-gateway/opentask/issues/35)) ([74ad7e5](https://github.com/inference-gateway/opentask/commit/74ad7e5af6c9a093cf42522c06b4d1dc69ab500f))
* add mergePrompts and new default prompt ([5b738f9](https://github.com/inference-gateway/opentask/commit/5b738f960bb1648b2dc0d09ab66a672049b9a43f))
* **edge:** publish to Microsoft Edge Add-ons ([#30](https://github.com/inference-gateway/opentask/issues/30)) ([25a7675](https://github.com/inference-gateway/opentask/commit/25a7675eea83ee3ad245e47a49d67d2ab7f6a6e1))
* **firefox:** add Firefox-compatible build with shared manifest overrides ([#32](https://github.com/inference-gateway/opentask/issues/32)) ([4ca737d](https://github.com/inference-gateway/opentask/commit/4ca737d6b071707427a2a260e1b69823351b3e6c))
* **safari:** add Safari Web Extension packaging and release docs ([#33](https://github.com/inference-gateway/opentask/issues/33)) ([9e6a80f](https://github.com/inference-gateway/opentask/commit/9e6a80f7e03d68f4817fbdd7aaad39d160c4c334))

### 🐛 Bug Fixes

* **workflow:** attribute generated-workflow commits to the App bot ([#34](https://github.com/inference-gateway/opentask/issues/34)) ([301ffd4](https://github.com/inference-gateway/opentask/commit/301ffd49a6ae29a26e135a3cae889fc263160df4))

### 👷 CI

* **tasks:** install task CLI in tasks.yml workflow ([#31](https://github.com/inference-gateway/opentask/issues/31)) ([970e628](https://github.com/inference-gateway/opentask/commit/970e628b22850a90636af5ab02ce0dc74c4fe094))

### 🔧 Miscellaneous

* update repository URL in .releaserc.yaml ([80ee5eb](https://github.com/inference-gateway/opentask/commit/80ee5eb86c4b46effb8ef2a2b9e113ee17b0db52))

## [0.3.0](https://github.com/inference-gateway/browser-extension/compare/v0.2.0...v0.3.0) (2026-07-24)

### ✨ Features

* add Infer Agent workflow ([#22](https://github.com/inference-gateway/browser-extension/issues/22)) ([cbff7ff](https://github.com/inference-gateway/browser-extension/commit/cbff7ff78109564ec8bb5d5a2e99cbc7cd70ddc1))
* add Infer Agent workflow ([#24](https://github.com/inference-gateway/browser-extension/issues/24)) ([759b677](https://github.com/inference-gateway/browser-extension/commit/759b677963c612dc96b25817d0dff1c5b584343e))
* add Infer Agent workflow ([#25](https://github.com/inference-gateway/browser-extension/issues/25)) ([baeb539](https://github.com/inference-gateway/browser-extension/commit/baeb5398667de26b3706e399b3b2d8e1d33e2fa4))
* add Infer Agent workflow ([#27](https://github.com/inference-gateway/browser-extension/issues/27)) ([3619140](https://github.com/inference-gateway/browser-extension/commit/3619140c45f518dd8249f05f2c72683bec13bc48))
* add permissions management for Infer Agent and update workflow generation ([5d23370](https://github.com/inference-gateway/browser-extension/commit/5d233703a13230ca10de0b20ada24d1287e1e478))
* add skills registry and task management ([f652da6](https://github.com/inference-gateway/browser-extension/commit/f652da68b829ca7eabc5c5de4282618a5c871ff6))
* **popup:** add toolbar popup with one-click Infer Agent install ([#19](https://github.com/inference-gateway/browser-extension/issues/19)) ([93b4634](https://github.com/inference-gateway/browser-extension/commit/93b46345d68f3dbc8f50b9493a4ee8467baa1cae))
* **edge:** publish to Microsoft Edge Add-ons ([#8](https://github.com/inference-gateway/browser-extension/issues/8))

### 🐛 Bug Fixes

* handle empty path in ghFetch URL ([1dd57d9](https://github.com/inference-gateway/browser-extension/commit/1dd57d9c830229e8ff7657fd17967e96b2ac3fbf))

### 🔧 Miscellaneous

* delete .github/workflows/infer.yml ([f97fe01](https://github.com/inference-gateway/browser-extension/commit/f97fe01657c83046d51d9c18795675def9d7da20))

## [0.2.0](https://github.com/inference-gateway/browser-extension/compare/v0.1.0...v0.2.0) (2026-07-24)

### ✨ Features

* add deterministic marketplace packaging and GitHub Release artifacts ([#15](https://github.com/inference-gateway/browser-extension/issues/15)) ([5500226](https://github.com/inference-gateway/browser-extension/commit/5500226aee216d41b100f47681104b06f296c1f1))
* add privacy docs and harden GitHub token management ([#14](https://github.com/inference-gateway/browser-extension/issues/14)) ([2e14581](https://github.com/inference-gateway/browser-extension/commit/2e145810d21592567733e4a7500f1a3830dc3ed5))
* prepare Chrome Web Store listing assets ([#16](https://github.com/inference-gateway/browser-extension/issues/16)) ([290797e](https://github.com/inference-gateway/browser-extension/commit/290797ecdbe7b791e14ff29e8160700ca736a7c5))

### 📚 Documentation

* update package description ([96b650b](https://github.com/inference-gateway/browser-extension/commit/96b650b295a528a6f3227f4c14dc5ba0304d9e7a))
