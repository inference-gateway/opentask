# Store Privacy Declarations

Reusable, copy-paste answers for the Web Store listing's **Privacy** tab. Keep these
in sync with `manifest.json` and [`PRIVACY.md`](../../PRIVACY.md). These declarations
apply identically to Chrome Web Store, Microsoft Edge Add-ons, and Firefox Add-ons,
except the `sidePanel`, `notifications`, `tabCapture`, and `offscreen` entries: they
apply only to the Chrome and Edge builds. Firefox and Safari replace `permissions`
wholesale with `storage`, `activeTab`, `tabs`, `scripting`, and `alarms`, so their
bundles never request those four - they ship no side panel, and the Record control
hides itself without `chrome.tabCapture`.

## Single purpose

> Adds AI-agent tooling to GitHub's issue and pull request pages: skill
> tab-completion and a quick-prompts palette in the comment boxes, Tasks/Skills/Init
> panels in the repository navigation, a Refine button on issues, and a side panel
> (Chrome/Edge) that pairs with a local `infer` CLI to drive browser-use
> automation, with optional RunPod GPU provisioning for self-hosted models.

## Permission justifications

### `storage`
> Stores the user's settings on their own device: the editable quick-prompts list,
> orchestrator and agent settings (including an optional RunPod API key the user
> enters and local bridge port/token settings), and short-lived caches (a 10-minute
> per-repository skill cache and the agents catalog). Nothing is synced or sent to
> a server by the extension.

### `activeTab`
> Lets the browser-use bridge click, type, read, and capture a screenshot in the
> one tab the agent opened itself with its `navigate` command, and lets the popup
> open the side panel on the current window. The bridge never falls back to the
> tab the user has focused: until the agent has opened its own tab, every such
> command fails with "no controlled tab: navigate to a page first".

### `tabs`
> Lets the bridge open, navigate, and focus the one tab the agent opened itself
> (a screenshot activates that tab first), and focuses the right window when an
> approval notification is clicked. The bridge's `tabs` command, which returns the
> URL and title of every open tab to the user's local `infer` CLI, is off by
> default and works only after the user enables "Let the agent list open tabs"
> (Options -> Orchestrator -> CLI Bridge). Tab URLs are not collected.

### `scripting`
> Injects helper scripts only into the one tab the agent opened through the bridge,
> so the AI agent can read page state (interactive fields, field types) and
> interact with forms on the user's behalf. Only the user's approved commands are
> executed. While the user records a tab (Record control), it also injects a red
> outline into the recorded tab to show that recording is in progress, and removes
> it when the recording ends.

### `sidePanel`
> Opens the extension's side panel - the chat/browser-use UI paired with the local
> `infer` CLI - from the popup, from the approval notification, and from bridge
> commands.

### `alarms`
> A one-minute recurring alarm retries the local CLI bridge WebSocket while it is
> disconnected. It dials only when the browser has no side panel (Firefox, Safari),
> when the bridge token comes from enterprise policy, or when the user clicked
> Connect earlier in the same service worker lifetime. After the service worker
> restarts, a Chrome or Edge side panel without a policy token waits for the user's
> next Connect click.

### `notifications`
> Shows a system notification when the AI agent asks the user to approve a tool
> call from the side panel, so the request can be reviewed without watching the
> panel. The notification carries the tool name only, and clicking it focuses the
> panel.

### `tabCapture`
> Records the current tab when the user clicks Record, at their explicit
> request, to save a short screen capture the user can send to the agent so it
> can distill a demonstrated workflow into a reusable skill. The recording stays
> local: it is offered to the side panel's composer, and the user's own `infer`
> CLI writes it on the user's machine when the message is sent.

### `offscreen`
> Hosts an invisible document that runs the MediaRecorder for the tab recording
> above (service workers cannot process media streams). It exists only while a
> recording runs or is being saved, then it is closed.

### Host permission - `https://rest.runpod.io/*`
> Only used if the user configures their own RunPod API key (Options page,
> Orchestrator tab): it provisions and queries a self-hosted GPU pod that serves a
> llama.cpp OpenAI-compatible model endpoint. Without a RunPod key this host is
> never contacted.

### Host permissions - `http://*/*`, `https://*/*`, `<all_urls>`
> Used by the browser-use bridge: the user's locally connected `infer` CLI agent
> can open one tab of its own with `navigate`, then read, act in, and capture
> screenshots of that tab only - never any other tab. `navigate` accepts only
> `http:` and `https:` URLs and refuses others such as `file:`, `chrome:`, `data:`,
> and `javascript:`. Page data from that tab goes only to the user's own local CLI
> bridge on localhost, not to the developer or any server.

### Content-script host access - `https://github.com/*`
> The content script runs on github.com to detect the issue/PR comment textarea,
> render the completion dropdown and prompts palette, inject the repo-nav items and
> the issue Refine button, and insert text at the caret. It reads only the focused
> comment box's value/caret and the page path (to resolve `owner/repo`), and it does
> not read cookies or credentials.

## Remote code

> **No.** The extension executes no remotely hosted code. All logic ships in the
> package, and network calls fetch JSON data (skill listings, the agents catalog,
> RunPod pod state), never code.

## Data usage disclosures

- **Data collected:** none is transmitted to the developer. There is no backend
  server, no analytics, and no telemetry.
- **Settings and API keys:** stored locally in `chrome.storage.local` on the
  user's device only. This includes an optional RunPod API key the user enters, and
  the extension holds no GitHub credential (GitHub calls run through the user's
  own `gh` CLI on the connected CLI host).
- **Not sold or transferred** to third parties.
- **Not used** for anything unrelated to the single purpose above.
- **No creditworthiness / lending** use.

The full user-facing policy is [`PRIVACY.md`](../../PRIVACY.md), linked from the
store listing's *Privacy policy URL* field.