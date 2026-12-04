import * as storage from "./shared/storage";
import {
  MAX_ERROR_DETAIL_CHARS,
  isValidHf,
  podRequestBody,
  githubError,
  parseGhHttp,
  type Skill,
  type SkillsCatalogResponse,
  type ApplySkillsResponse,
  type DispatchTaskResponse,
  type AgentsCatalogResponse,
  type GpuState,
} from "./shared/messages";
import {
  DEFAULT_BOT,
  DEFAULT_PERMISSIONS,
  DEFAULT_PLUGINS,
  DEFAULT_INIT,
  DEFAULT_INSTRUCTIONS,
  DEFAULT_DEPENDENCIES,
  isBotConfig,
  isPermissions,
  isPluginOption,
  isInitConfig,
  isDependenciesConfig,
  enabledPlugins,
  normalizeTimeout,
} from "./shared/models";
import type { BotConfig, Permissions, PluginOption, DependenciesConfig } from "./shared/models";
import { REGISTRY, parseSource, isCatalogSkill, type CatalogSkill } from "./shared/skills";
import {
  taskBody,
  taskTitle,
  refinePrompt,
  DEFAULT_REFINE_PROMPT,
  REFINE_SYSTEM_PROMPT,
  initPrompt,
} from "./shared/task";
import { CATALOG_URL, agentsFromCatalog } from "./shared/agents";
import {
  createRecordingBox,
  frameToolsCommand,
  frameToolsStatus,
  frameToolsStatusCommand,
  normalizeRecordCap,
  paintRecordingOverlay,
  supportsTabCapture,
  type RecordState,
} from "./shared/recording";
import type { Attachment } from "./shared/agui";
import type { RecordStopResponse, RecordTakeResponse, RecordToolsResponse } from "./shared/messages";
import { initBridge, callTool, sendUserMessage, startNewSession, CLI_DOWN } from "./lib/bridge";

initBridge();

const TTL = 10 * 60 * 1000;

// One shared TTL cache over chrome.storage.local: owns the { ts, items } envelope and the
// staleness rule so callers only say what to fetch. Keys match the per-site copies this
// replaces, so previously cached entries still read as fresh.
type Cached<T> = { ts: number; items: T };

async function cachedFor<T>(key: string, load: () => Promise<T>): Promise<T> {
  const cached = await storage.get<Cached<T>>(key);
  if (cached && Date.now() - cached.ts < TTL) return cached.items;
  const items = await load();
  await storage.set(key, { ts: Date.now(), items });
  return items;
}

const TOOL_TIMEOUT_MS = 310_000;
const PR_RETRY_DELAY_MS = 1500;
const PR_RETRY_ATTEMPTS = 3;
const OFFSCREEN_SEND_RETRY_MS = 150;

// HTTP status codes the gh API call paths branch on.
const HTTP_STATUS = {
  OK: 200,
  NO_CONTENT: 204,
  NOT_FOUND: 404,
  EMPTY_REPO: 409,
  VALIDATION_FAILED: 422,
  SERVER_ERROR: 500,
} as const;

const WORKFLOW_PATH = ".github/workflows/tasks.yml";
const WORKFLOW_FILE = "tasks.yml";
const SKILLS_BRANCH = "infer-skills-update";
const RECORD_META_KEY = "record-meta";
const RECORD_TAB_KEY = "record-tab";

const heldRecording = createRecordingBox();
let frameTools: Promise<RecordToolsResponse> | undefined;

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "check-install") {
    checkInstall(msg.owner, msg.repo)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "install") {
    doInstall(msg.owner, msg.repo, msg.context)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "create-task") {
    createTask(msg.owner, msg.repo, msg.prompt)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "dispatch-task") {
    dispatchTask(msg.owner, msg.repo, msg.model, msg.prompt)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "refine-issue") {
    refineIssue(msg.owner, msg.repo, msg.issue)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "init-project") {
    initProject(msg.owner, msg.repo)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "skills-catalog") {
    getCatalog(msg.owner, msg.repo)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "apply-skills") {
    applySkills(msg.owner, msg.repo, msg.add, msg.remove)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "list-repos") {
    listRepos()
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "current-repo") {
    currentRepo()
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "agents-catalog") {
    fetchAgentsCatalog()
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "provision-gpu") {
    provisionGPU(msg.gpuTypeId, msg.modelId, msg.hf, msg.cloudType)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "deprovision-gpu") {
    deprovisionGPU()
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "gpu-status") {
    gpuStatus()
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "record-start") {
    recordStart(msg.streamId, msg.tabId)
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "record-stop") {
    recordStop()
      .then((r) => sendResponse(r))
      .catch((err) => sendResponse({ error: String(err) }));
    return true;
  }
  if (msg?.type === "record-status") {
    recordState()
      .then((state) => sendResponse({ state }))
      .catch(() => sendResponse({ state: { status: "idle" } satisfies RecordState }));
    return true;
  }
  if (msg?.type === "record-take") {
    const recording = heldRecording.take();
    if (recording) void ensureFrameTools();
    sendResponse(recording ? ({ recording } satisfies RecordTakeResponse) : {});
    return false;
  }
  if (msg?.type === "record-tools") {
    ensureFrameTools().then((r) => sendResponse(r));
    return true;
  }
  if (msg?.type === "record-saved") {
    void holdRecording(msg.recording);
    return false;
  }
  if (msg?.type !== "skills") return false;
  getSkills(msg.owner, msg.repo)
    .then((items) => sendResponse({ items }))
    .catch((err) => sendResponse({ error: String(err) }));
  return true;
});

async function getSkills(owner: string, repo: string): Promise<Skill[]> {
  const repoSkills = await cachedFor(`skills:${owner}/${repo}`, () => fetchFromGitHub(owner, repo));

  const pluginSkills = await fetchPluginSkills();
  const names = new Set(repoSkills.map((s) => s.name));
  return [...repoSkills, ...pluginSkills.filter((s) => !names.has(s.name))];
}

async function loadPlugins(): Promise<PluginOption[]> {
  const stored = await storage.get<unknown>("plugins");
  return Array.isArray(stored) && stored.every(isPluginOption) ? (stored as PluginOption[]) : DEFAULT_PLUGINS;
}

async function loadDependencies(): Promise<DependenciesConfig> {
  const stored = await storage.get<unknown>("dependencies");
  return isDependenciesConfig(stored) ? stored : DEFAULT_DEPENDENCIES;
}

// Agent names the user checked in the Agents panel (AgentsTab), fed to infer-action's
// `agents:` input on (re)install.
async function loadSelectedAgents(): Promise<string[]> {
  const stored = await storage.get<unknown>("selected-agents");
  return Array.isArray(stored) ? stored.filter((x): x is string => typeof x === "string") : [];
}

async function fetchPluginSkills(): Promise<Skill[]> {
  const plugins = await loadPlugins();
  return enabledPlugins(plugins).map((id) => {
    const name = id.split("/").pop()!;
    return { name: `${name}:${name}` };
  });
}

// The single GitHub App config from the Workflow tab, else DEFAULT_BOT.
async function loadBot(): Promise<BotConfig> {
  const stored = await storage.get<unknown>("bot");
  return isBotConfig(stored) ? stored : DEFAULT_BOT;
}

// Every repo the user's gh auth can access (owned, collaborator, org member) as
// "owner/name". Powers the Workflows tab's owner + repository dropdowns.
async function listRepos(): Promise<{ repos: string[] } | { error: string }> {
  const r = await callTool(
    "Bash",
    { command: "gh api 'user/repos?per_page=100' --paginate --jq '.[].full_name'" },
    TOOL_TIMEOUT_MS
  );
  if (!r.success) return { error: r.error || r.output || "gh api user/repos failed" };
  return {
    repos: r.output
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
  };
}

// The repo the connected CLI is running in ("owner/name"), from its working
// directory. Preselects the Install form's owner + repository dropdowns.
async function currentRepo(): Promise<{ repo: string } | { error: string }> {
  const r = await callTool("Bash", { command: "gh repo view --json nameWithOwner -q .nameWithOwner" });
  if (!r.success) return { error: r.error || r.output || "gh repo view failed" };
  return { repo: r.output.trim() };
}

async function fetchFromGitHub(owner: string, repo: string): Promise<Skill[]> {
  const res = await ghFetch(owner, repo, "contents/.agents/skills");
  if (res.status === HTTP_STATUS.NOT_FOUND) return [];
  if (!res.ok) throw await ghFail(res);
  const data = await res.json();
  if (!Array.isArray(data)) return [];
  return data.filter((e) => e?.type === "dir").map((e) => ({ name: String(e.name) }));
}

// Response-shaped subset the ~20 call sites actually use, backed by `gh api` on
// the CLI host instead of a direct fetch, so the extension never holds a credential.
type GhResponse = { status: number; ok: boolean; json(): Promise<any>; text(): Promise<string> };

// Single-quote for bash: close, escaped quote, reopen.
const shq = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

async function ghFetch(owner: string, repo: string, path: string, init?: RequestInit): Promise<GhResponse> {
  const api = path ? `repos/${owner}/${repo}/${path}` : `repos/${owner}/${repo}`;
  let cmd = `gh api ${shq(api)} --include`;
  if (init?.method && init.method !== "GET") cmd += ` -X ${init.method}`;
  if (typeof init?.body === "string") cmd = `printf %s ${shq(init.body)} | ${cmd} --input -`;
  const r = await callTool("Bash", { command: cmd });
  const { status, body } = parseGhHttp(r.output, r.error);
  return { status, ok: status >= 200 && status < 300, json: async () => JSON.parse(body), text: async () => body };
}

// The Error to throw for a failed GitHub call: carries GitHub's own explanation
// ("Invalid tree info") instead of a bare status code. Use as `throw await ghFail(res)`.
async function ghFail(res: GhResponse): Promise<Error> {
  return new Error(githubError(res.status, await res.text().catch(() => "")));
}

// The default branch's head sha. GET /repos has no `head` field, so an empty repo is
// detected where it actually shows: the ref lookup answers 409 "Git Repository is empty."
// on a repo with no commits - then seed one so there is a base to branch from.
async function headShaFor(owner: string, repo: string, branch: string): Promise<string> {
  const res = await ghFetch(owner, repo, `git/ref/heads/${branch}`);
  if (res.ok) return (await res.json()).object.sha;
  if (res.status !== HTTP_STATUS.NOT_FOUND && res.status !== HTTP_STATUS.EMPTY_REPO) throw await ghFail(res);
  return createInitialCommit(owner, repo);
}

async function checkInstall(
  owner: string,
  repo: string
): Promise<{ installed: boolean; url?: string } | { error: string }> {
  const res = await ghFetch(owner, repo, `contents/${WORKFLOW_PATH}`);
  if (res.status === HTTP_STATUS.OK) {
    const data = await res.json();
    return { installed: true, url: data.html_url };
  }
  if (res.status === HTTP_STATUS.NOT_FOUND) return { installed: false };
  throw await ghFail(res);
}

// Serialize the extension settings the CLI has no config for, as freeform
// guidance for the install agent.
async function installSettingsContext(): Promise<string> {
  const bot: BotConfig = await loadBot();
  const storedPerms = await storage.get<unknown>("permissions");
  const perms: Permissions = isPermissions(storedPerms) ? storedPerms : DEFAULT_PERMISSIONS;
  const plugins = enabledPlugins(await loadPlugins());
  const agents = await loadSelectedAgents();
  const instructions = (await storage.get<string>("instructions")) ?? DEFAULT_INSTRUCTIONS;
  const debug = (await storage.get<boolean>("debug")) ?? false;
  const visionModel = (await storage.get<string>("visionModel")) ?? "";
  const imageModel = (await storage.get<string>("imageModel")) ?? "";
  const reviewInline = (await storage.get<boolean>("reviewInline")) ?? false;
  const timeout = normalizeTimeout(await storage.get<unknown>("timeout"));
  const deps = await loadDependencies();

  const lines: string[] = [`Job timeout-minutes: ${timeout}.`];
  if (bot.enabled)
    lines.push(
      `Use the GitHub App token variant: client-id secret ${bot.clientId}, private-key secret ${bot.privateKeySecret}.`
    );
  if (plugins.length) lines.push(`Pre-install these infer-action plugins: ${plugins.join(", ")}.`);
  if (agents.length) lines.push(`Expose these A2A agents (agents input): ${agents.join(",")}.`);
  if (!perms.createPRs) lines.push("Default enable-git-operations to false (advisory mode).");
  if (perms.createIssues) lines.push("Allow gh issue create/edit in bash-allow-append.");
  if (perms.comment) lines.push("Allow gh issue comment and gh pr comment in bash-allow-append.");
  if (deps.apt?.trim()) lines.push(`apt packages: ${deps.apt.trim()}.`);
  const langs = deps.items.filter((d) => d.enabled && d.id !== "task").map((d) => d.id);
  if (!deps.autoDetect && langs.length)
    lines.push(`Ensure the workflow's languages input includes: ${langs.join(" ")}.`);
  if (debug) lines.push("Enable debug output.");
  if (reviewInline) lines.push('Set review-inline: "true".');
  if (visionModel.trim()) lines.push(`Vision model: ${visionModel.trim()}.`);
  if (imageModel.trim()) lines.push(`Image generation model: ${imageModel.trim()}.`);
  if (instructions.trim()) lines.push(`Custom instructions for the agent:\n${instructions.trim()}`);
  return lines.join("\n");
}

// Install or update the workflow via the CLI's /install-opentask shortcut -
// the CLI owns the canonical install prompt and submits it as a regular chat
// message, so the turn streams live in the side panel and the push / PR
// creation go through the usual tool-approval flow there.
async function doInstall(owner: string, repo: string, context?: string): Promise<{ sent: true } | { error: string }> {
  const extra = [context?.trim(), await installSettingsContext()].filter(Boolean).join("\n");
  if (!startNewSession()) return { error: CLI_DOWN };
  if (!sendUserMessage(`/install-opentask ${owner}/${repo}${extra ? `\n${extra}` : ""}`)) return { error: CLI_DOWN };
  return { sent: true };
}

// Send a free-text task: open an issue whose body carries the "@opentask" trigger, so
// the installed workflow fires on issues.opened and the agent picks it up.
async function createTask(owner: string, repo: string, prompt: string): Promise<{ url: string } | { error: string }> {
  if (!prompt || !prompt.trim()) return { error: "Task is empty." };
  const res = await ghFetch(owner, repo, "issues", {
    method: "POST",
    body: JSON.stringify({ title: taskTitle(prompt), body: taskBody(prompt) }),
  });
  if (res.status === HTTP_STATUS.NOT_FOUND) return { error: "Repo not found, or your gh account can't access it." };
  if (!res.ok) throw await ghFail(res);
  const data = await res.json();
  return { url: data.html_url };
}

// Run a free-text task without an issue: dispatch the installed workflow with the prompt,
// which infer-action picks up via its direct-prompt input. An empty `model` omits the input
// entirely so the workflow's own `vars.DEFAULT_MODEL` decides - only a deliberate pick in
// the Run task dropdown sends an override.
async function dispatchTask(
  owner: string,
  repo: string,
  model: string,
  prompt: string,
  extra?: Record<string, string>
): Promise<DispatchTaskResponse> {
  if (!prompt || !prompt.trim()) return { error: "Task is empty." };
  const repoRes = await ghFetch(owner, repo, "");
  if (!repoRes.ok) return ghError(repoRes);
  const base = (await repoRes.json()).default_branch;

  const dispatch = (inputs: Record<string, string>) =>
    ghFetch(owner, repo, `actions/workflows/${WORKFLOW_FILE}/dispatches`, {
      method: "POST",
      body: JSON.stringify({ ref: base, inputs }),
    });
  const core: Record<string, string> = model ? { model, prompt } : { prompt };
  let res = await dispatch({ ...core, ...extra });
  if (res.status === HTTP_STATUS.VALIDATION_FAILED && extra) res = await dispatch(core);
  if (res.status === HTTP_STATUS.NO_CONTENT) return { url: `https://github.com/${owner}/${repo}/actions` };
  if (res.status === HTTP_STATUS.NOT_FOUND)
    return { error: "Workflow not found on the default branch. Merge the OpenTask Agent install PR first." };
  if (res.status === HTTP_STATUS.VALIDATION_FAILED)
    return {
      error:
        "Dispatch rejected - the installed workflow may predate the prompt input. Re-install the OpenTask Agent workflow.",
    };
  throw await ghFail(res);
}

// Refine one existing issue: dispatch the workflow with a refine prompt. Sends no model,
// so the repository's DEFAULT_MODEL variable picks it. Delegates to dispatchTask for the
// actual dispatch + error handling.
async function refineIssue(owner: string, repo: string, issue: number): Promise<DispatchTaskResponse> {
  const template = (await storage.get<string>("refinePrompt")) ?? DEFAULT_REFINE_PROMPT;
  return dispatchTask(owner, repo, "", refinePrompt(owner, repo, issue, template), {
    enable_git: "false",
    system_prompt: REFINE_SYSTEM_PROMPT,
  });
}

// Scaffold a repo: read the global init config, then dispatch the installed workflow with
// an init prompt. Like refineIssue, delegates to dispatchTask for dispatch + error handling
// (including "workflow not found - merge the install PR first" when it isn't installed yet).
async function initProject(owner: string, repo: string): Promise<DispatchTaskResponse> {
  const storedInit = await storage.get<unknown>("init");
  const init = isInitConfig(storedInit) ? storedInit : DEFAULT_INIT;
  return dispatchTask(owner, repo, "", initPrompt(owner, repo, init));
}

// --- Skills registry ---
async function getCatalog(owner: string, repo: string): Promise<SkillsCatalogResponse> {
  const [catalog, installed, languages] = await Promise.all([
    fetchCatalog(),
    getSkills(owner, repo).then((s) => s.map((x) => x.name)),
    fetchLanguages(owner, repo).then((l) => l.slice(0, 3)),
  ]);
  return { catalog, installed, languages };
}

async function fetchCatalog(): Promise<CatalogSkill[]> {
  return cachedFor<CatalogSkill[]>("skills-catalog", async () => {
    const res = await ghFetch(REGISTRY.owner, REGISTRY.repo, "contents/catalog.json");
    if (!res.ok) throw await ghFail(res);
    const file = await res.json();
    const json = JSON.parse(decodeBase64(file.content));
    return Array.isArray(json.skills) ? json.skills.filter(isCatalogSkill) : [];
  });
}

async function fetchLanguages(owner: string, repo: string): Promise<string[]> {
  const res = await ghFetch(owner, repo, "languages");
  if (!res.ok) return [];
  const data = await res.json();
  return Object.entries(data as Record<string, number>)
    .sort((a, b) => b[1] - a[1])
    .map(([lang]) => lang);
}

// --- Agents catalog ---
// Thrown by the loader on a non-OK response, so the failure surfaces as { error } at the
// caller without ever being written into the cache.
class HttpError extends Error {}

async function fetchAgentsCatalog(): Promise<AgentsCatalogResponse> {
  try {
    const catalog = await cachedFor("agents-catalog", async () => {
      const res = await fetch(CATALOG_URL);
      if (!res.ok) throw new HttpError(`Failed to fetch agents catalog (HTTP ${res.status})`);
      return agentsFromCatalog(await res.json());
    });
    return { catalog };
  } catch (err) {
    if (err instanceof HttpError) return { error: err.message };
    throw err;
  }
}

async function applySkills(owner: string, repo: string, add: string[], remove: string[]): Promise<ApplySkillsResponse> {
  if (!add.length && !remove.length) return { error: "No changes selected." };
  const repoRes = await ghFetch(owner, repo, "");
  if (!repoRes.ok) return ghError(repoRes);
  const base = (await repoRes.json()).default_branch;

  const baseSha = await headShaFor(owner, repo, base);
  const baseTree = (await ghFetch(owner, repo, `git/commits/${baseSha}`).then((r) => r.json())).tree.sha;

  const tree: Record<string, unknown>[] = [];

  if (add.length) {
    const catalog = await fetchCatalog();
    for (const name of add) {
      const entry = catalog.find((c) => c.name === name);
      const src = entry && parseSource(entry.source);
      if (!src) return { error: `Skill "${name}" has no resolvable source.` };
      const srcTree = await resolveTree(src.owner, src.repo, src.ref);
      const files = (await listTreeFiles(src.owner, src.repo, srcTree)).filter((f) =>
        f.path.startsWith(`${src.path}/`)
      );
      if (!files.length) return { error: `Skill "${name}" is empty at its source.` };
      for (const f of files) {
        const rel = f.path.slice(src.path.length + 1);
        const blob = await ghFetch(src.owner, src.repo, `git/blobs/${f.sha}`).then((r) => r.json());
        const made = await ghFetch(owner, repo, "git/blobs", {
          method: "POST",
          body: JSON.stringify({ content: blob.content, encoding: "base64" }),
        }).then((r) => r.json());
        tree.push({ path: `.agents/skills/${name}/${rel}`, mode: f.mode, type: "blob", sha: made.sha });
      }
    }
  }

  if (remove.length) {
    const current = await listTreeFiles(owner, repo, baseTree);
    for (const name of remove) {
      const prefix = `.agents/skills/${name}/`;
      for (const f of current.filter((f) => f.path.startsWith(prefix))) {
        tree.push({ path: f.path, mode: f.mode, type: "blob", sha: null });
      }
    }
  }

  if (!tree.length) return { error: "Nothing to change." };

  const newTree = await ghFetch(owner, repo, "git/trees", {
    method: "POST",
    body: JSON.stringify({ base_tree: baseTree, tree }),
  }).then((r) => r.json());

  const parts = [add.length ? `install ${add.join(", ")}` : "", remove.length ? `remove ${remove.join(", ")}` : ""]
    .filter(Boolean)
    .join("; ");
  const commit = await ghFetch(owner, repo, "git/commits", {
    method: "POST",
    body: JSON.stringify({
      message: `chore: update OpenTask skills (${parts})`,
      tree: newTree.sha,
      parents: [baseSha],
    }),
  }).then((r) => r.json());

  const skillsBranch = `${SKILLS_BRANCH}-${Date.now().toString(36)}`;
  const mk = await ghFetch(owner, repo, "git/refs", {
    method: "POST",
    body: JSON.stringify({ ref: `refs/heads/${skillsBranch}`, sha: commit.sha }),
  });
  if (!mk.ok) return ghError(mk);

  const title = "chore: update OpenTask skills";
  const body = skillsPrBody(add, remove);
  const prRes = await openPull(owner, repo, { title, head: skillsBranch, base, body });
  if (prRes.ok) return { prUrl: (await prRes.json()).html_url };
  if (prRes.status >= HTTP_STATUS.SERVER_ERROR) {
    const detail = await prRes.text().catch(() => "");
    console.warn(`[igw] POST /pulls ${prRes.status}: ${detail.slice(0, MAX_ERROR_DETAIL_CHARS)}`);
    const q = `expand=1&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    return { prUrl: `https://github.com/${owner}/${repo}/compare/${base}...${skillsBranch}?${q}` };
  }
  return ghError(prRes);
}

// Create the initial commit on an empty repo so we can create branches and PRs.
// Goes through the Contents API, which creates the default branch when the repo has no
// commits. The git-data route cannot: POST /git/trees rejects an empty tree with
// 422 "Invalid tree info", and every later call then inherits an undefined sha.
async function createInitialCommit(owner: string, repo: string): Promise<string> {
  const res = await ghFetch(owner, repo, "contents/README.md", {
    method: "PUT",
    body: JSON.stringify({ message: "chore: initial commit", content: btoa(`# ${repo}\n`) }),
  });
  if (!res.ok) throw await ghFail(res);
  return (await res.json()).commit.sha;
}

// GitHub's POST /pulls transiently 500s in the moment right after a branch ref is
// updated + committed (its diff isn't computed yet), so retry a few times on 5xx.
async function openPull(owner: string, repo: string, payload: Record<string, unknown>): Promise<GhResponse> {
  let res!: GhResponse;
  for (let i = 0; i < PR_RETRY_ATTEMPTS; i++) {
    res = await ghFetch(owner, repo, "pulls", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (res.ok || res.status < HTTP_STATUS.SERVER_ERROR) return res;
    await new Promise((r) => setTimeout(r, PR_RETRY_DELAY_MS));
  }
  return res;
}

function skillsPrBody(add: string[], remove: string[]): string {
  const lines = [
    "## Update OpenTask skills",
    "",
    "Applied from the [Inference Gateway skills registry](https://github.com/inference-gateway/skills) via the browser extension. Skills live under `.agents/skills/`.",
  ];
  if (add.length) lines.push("", `**Installed:** ${add.map((n) => `\`${n}\``).join(", ")}`);
  if (remove.length) lines.push("", `**Removed:** ${remove.map((n) => `\`${n}\``).join(", ")}`);
  return lines.join("\n") + "\n";
}

// Resolve a ref (branch or tag) to its tree sha: the trees API wants a tree sha, not a ref.
async function resolveTree(owner: string, repo: string, ref: string): Promise<string> {
  const res = await ghFetch(owner, repo, `commits/${ref}`);
  if (!res.ok) throw await ghFail(res);
  return (await res.json()).commit.tree.sha;
}

async function listTreeFiles(
  owner: string,
  repo: string,
  treeSha: string
): Promise<{ path: string; sha: string; mode: string }[]> {
  const res = await ghFetch(owner, repo, `git/trees/${treeSha}?recursive=1`);
  if (!res.ok) throw await ghFail(res);
  const data = await res.json();
  const all = Array.isArray(data.tree) ? data.tree : [];
  return all
    .filter((e: { type: string }) => e.type === "blob")
    .map((e: { path: string; sha: string; mode: string }) => ({ path: e.path, sha: e.sha, mode: e.mode }));
}

// GitHub Contents/blob base64 comes newline-wrapped: decode as UTF-8 (skill text may be non-ASCII).
function decodeBase64(b64: string): string {
  const bin = atob(b64.replace(/\s/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

async function ghError(res: GhResponse): Promise<{ error: string }> {
  if (res.status === HTTP_STATUS.NOT_FOUND) return { error: "Repo not found, or your gh account can't access it." };
  return { error: githubError(res.status, await res.text().catch(() => "")) };
}

// --- RunPod GPU provisioning ---

async function runpodFetch(path: string, init?: RequestInit): Promise<Response> {
  const key = await storage.get<string>("runpod-key");
  if (!key) throw new Error("No RunPod API key configured. Add one in Settings > Orchestrator.");
  return fetch(`https://rest.runpod.io/v1${path}`, {
    ...init,
    headers: {
      ...(init?.headers as Record<string, string>),
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
  });
}

// RunPod error bodies are JSON like {"error":"..."} or plain text: surface whichever.
async function runpodError(res: Response): Promise<string> {
  const text = await res.text().catch(() => "");
  const detail = runpodErrorDetail(text) ?? text;
  return `RunPod ${res.status}: ${detail || res.statusText}`;
}

function runpodErrorDetail(text: string): string {
  try {
    const json = JSON.parse(text) as { error?: string; message?: string };
    return json.error ?? json.message ?? text;
  } catch {
    return text;
  }
}

async function loadGpuState(): Promise<GpuState> {
  return (await storage.get<GpuState>("gpu-state")) ?? { status: "idle" };
}

async function saveGpuState(state: GpuState): Promise<void> {
  await storage.set("gpu-state", state);
}

async function provisionGPU(
  gpuTypeId: string,
  modelId: string,
  hf: string,
  cloudType?: string
): Promise<{ state: GpuState } | { error: string }> {
  const existing = await loadGpuState();
  if (existing.status === "running" || existing.status === "provisioning") {
    return { error: `GPU is already ${existing.status}. Deprovision it first.` };
  }
  if (!isValidHf(hf)) return { error: `Invalid HF model ref: ${hf} (expected owner/repo:quant).` };

  const apiKey = [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");
  const body = podRequestBody(gpuTypeId, { id: modelId, label: modelId, hf: hf.trim() }, apiKey, cloudType);
  const res = await runpodFetch("/pods", { method: "POST", body: JSON.stringify(body) });
  if (!res.ok) {
    await saveGpuState({ status: "failed" });
    return { error: await runpodError(res) };
  }
  const pod = (await res.json()) as { id: string; podId?: string };
  const podId = pod.id ?? pod.podId;
  const state: GpuState = {
    status: "provisioning",
    podId,
    modelId,
    hf: hf.trim(),
    apiKey,
    endpointUrl: `https://${podId}-8080.proxy.runpod.net`,
    createdAt: Date.now(),
  };
  await saveGpuState(state);
  return { state };
}

async function deprovisionGPU(): Promise<{ state: GpuState } | { error: string }> {
  const state = await loadGpuState();
  if (!state.podId) return { state: { status: "idle" } };
  const res = await runpodFetch(`/pods/${state.podId}`, { method: "DELETE" });
  if (!res.ok && res.status !== HTTP_STATUS.NOT_FOUND) return { error: await runpodError(res) };
  const idle: GpuState = { status: "idle" };
  await saveGpuState(idle);
  return { state: idle };
}

async function gpuStatus(): Promise<{ state: GpuState } | { error: string }> {
  const state = await loadGpuState();
  if (!state.podId || state.status === "idle") return { state };
  const res = await runpodFetch(`/pods/${state.podId}`);
  if (res.status === HTTP_STATUS.NOT_FOUND) {
    const idle: GpuState = { status: "idle" };
    await saveGpuState(idle);
    return { state: idle };
  }
  if (!res.ok) return { error: await runpodError(res) };
  const pod = (await res.json()) as { desiredStatus?: string; status?: string };
  const status = pod.desiredStatus ?? pod.status ?? "unknown";
  if (status === "RUNNING") {
    const running: GpuState = { ...state, status: "running" };
    await saveGpuState(running);
    return { state: running };
  }
  if (status === "TERMINATED" || status === "STOPPED") {
    const idle: GpuState = { status: "idle" };
    await saveGpuState(idle);
    return { state: idle };
  }
  return { state: { ...state, status: "provisioning" } };
}

// --- Tab recording (Chrome only) ---
// The offscreen document owns the MediaRecorder: its "#recording" URL hash is
// the authoritative state (it survives service-worker restarts) - the same
// trick as Chrome's tab-capture sample. The UI mints the stream id on its own
// click gesture, so startRecording/stopRecording below carry no gesture needs.

async function ensureOffscreen(): Promise<void> {
  const contexts = await chrome.runtime.getContexts({});
  if (contexts.some((c) => c.contextType === chrome.runtime.ContextType.OFFSCREEN_DOCUMENT)) return;
  await chrome.offscreen.createDocument({
    url: "offscreen.html",
    reasons: [chrome.offscreen.Reason.USER_MEDIA],
    justification: "Record the current tab so the agent can distill a skill from the frames.",
  });
}

// Closes the offscreen recorder page once a save is done, and tolerates it already
// being gone (a restart, a second stop click) without throwing.
async function closeOffscreen(): Promise<void> {
  if (!chrome.offscreen) return;
  try {
    const contexts = await chrome.runtime.getContexts({});
    if (contexts.some((c) => c.contextType === chrome.runtime.ContextType.OFFSCREEN_DOCUMENT)) {
      await chrome.offscreen.closeDocument();
    }
  } catch {
    return;
  }
}

async function isRecording(): Promise<boolean> {
  const contexts = await chrome.runtime.getContexts({});
  return contexts.some(
    (c) =>
      c.contextType === chrome.runtime.ContextType.OFFSCREEN_DOCUMENT && (c.documentUrl ?? "").endsWith("#recording")
  );
}

async function recordState(): Promise<RecordState> {
  if (!(await isRecording())) return { status: "idle" };
  const meta = (await chrome.storage.session.get(RECORD_META_KEY))[RECORD_META_KEY] as RecordState | undefined;
  return { status: "recording", ...(meta ?? {}) };
}

// The offscreen listener responds asynchronously: right after createDocument it
// may not be listening yet, so retry the send briefly.
async function sendToOffscreen(
  msg: Record<string, unknown>
): Promise<{ state?: RecordState; error?: string; recording?: Attachment } | undefined> {
  let lastErr: unknown;
  for (let i = 0; i < 5; i++) {
    try {
      return (await chrome.runtime.sendMessage(msg)) as { state?: RecordState; error?: string } | undefined;
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, OFFSCREEN_SEND_RETRY_MS));
    }
  }
  throw lastErr;
}

// Starts the offscreen recorder, then keeps the metadata the status poll reads and the
// tab id the outline needs: offscreen documents cannot reach chrome.storage, so the
// worker owns both.
async function recordStart(streamId: string, tabId: number): Promise<RecordState | { error: string }> {
  if (!supportsTabCapture()) return { error: "Tab recording needs Chrome or Edge." };
  if (await isRecording()) return { error: "A recording is already running." };
  const capSeconds = normalizeRecordCap(await storage.get<unknown>("record-cap-seconds"));
  await ensureOffscreen();
  const resp = await sendToOffscreen({ target: "offscreen", type: "start-recording", streamId, capSeconds });
  if (!resp?.state) return { error: resp?.error ?? "Recording failed to start." };
  await chrome.storage.session.set({ [RECORD_META_KEY]: resp.state, [RECORD_TAB_KEY]: tabId });
  await markRecordingTab(tabId, true);
  return resp.state;
}

// Stops the offscreen recorder and holds the capture it hands back until the panel
// claims it, so a stop started from the popup still reaches the panel's composer.
async function recordStop(): Promise<RecordStopResponse> {
  if (!supportsTabCapture()) return { error: "Tab recording needs Chrome or Edge." };
  if (!(await isRecording())) return { status: "idle" };
  try {
    const resp = await sendToOffscreen({ target: "offscreen", type: "stop-recording" });
    if (resp?.error) return { error: resp.error };
    if (resp?.recording) {
      heldRecording.hold(resp.recording);
      announceCapture();
    }
    return resp?.state ?? { status: "idle" };
  } finally {
    await clearRecording();
  }
}

// A cap stop has no panel waiting on it, so its capture waits in the recording box
// until the panel claims it, and the outline and the offscreen recorder go right away.
async function holdRecording(recording: Attachment): Promise<void> {
  heldRecording.hold(recording);
  announceCapture();
  await clearRecording();
}

// The box is invisible to the panel, so a held capture is announced instead of
// polled for: claiming stays the panel's move, which keeps the hand-over single
// even when the panel also watched the recording end.
function announceCapture(): void {
  void chrome.runtime.sendMessage({ type: "record-available" }).catch(() => {});
}

// The frame extractor recordingLine points the agent at. Claiming a capture starts
// this in the background and the first send waits on it, so the agent never reads a
// recording against a missing ffmpeg, and a failed attempt is retried on the next call.
function ensureFrameTools(): Promise<RecordToolsResponse> {
  frameTools ??= installFrameTools().catch((err) => ({ error: String(err) }));
  return frameTools.then((r) => {
    if ("error" in r) frameTools = undefined;
    return r;
  });
}

// The CLI owns these tools, so its read-only `binaries status` check (sha256-based and
// on the default Bash allowlist) decides who sees the install prompt: a current ffmpeg
// never prompts, a missing one must install, and a stale one still extracts frames, so
// a denied or failed upgrade keeps it instead of failing the send. A check that says
// nothing readable falls back to trying the install, which then reports the real cause.
async function installFrameTools(): Promise<RecordToolsResponse> {
  const status = await callTool("Bash", { command: frameToolsStatusCommand() });
  if (status.success) return { ok: true };
  if (frameToolsStatus(status.output) !== "stale") return runFrameToolsInstall();
  await runFrameToolsInstall().catch(() => undefined);
  return { ok: true };
}

async function runFrameToolsInstall(): Promise<RecordToolsResponse> {
  const r = await callTool("Bash", { command: frameToolsCommand() }, TOOL_TIMEOUT_MS);
  return r.success ? { ok: true } : { error: r.error || r.output || "Could not install the frame extractor." };
}

// Outlines the captured tab while it records, and restricted pages and tabs that went away
// just ignore the injection.
async function markRecordingTab(tabId: number, on: boolean): Promise<void> {
  try {
    await chrome.scripting.executeScript({ target: { tabId }, func: paintRecordingOverlay, args: [on] });
  } catch {
    return;
  }
}

// Clears what a finished recording left behind: the tab outline, the keys the status
// poll reads, and the offscreen document the recorder ran in.
// ponytail: a recorder that dies before reporting a save leaves the outline on that
// page until it reloads.
async function clearRecording(): Promise<void> {
  const tabId = (await chrome.storage.session.get(RECORD_TAB_KEY))[RECORD_TAB_KEY] as number | undefined;
  await chrome.storage.session.remove([RECORD_META_KEY, RECORD_TAB_KEY]);
  if (tabId) await markRecordingTab(tabId, false);
  await closeOffscreen();
}
