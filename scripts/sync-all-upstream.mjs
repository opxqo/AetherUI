import fs from "node:fs";
import path from "node:path";

const engineDir = path.resolve("src/affectui-engine");
const indexFile = path.join(engineDir, "index-BIaOzCBe.js");
const indexCode = fs.readFileSync(indexFile, "utf8");

const BLOCK_CATEGORIES = new Set([
  "Feature sections",
  "Integrations",
  "Productivity",
  "Billing",
  "Analytics",
  "Social proof",
  "Pricing",
]);
const ILLUSTRATION_CATEGORIES = new Set([
  "Card illustrations",
  "Product scenes",
  "Maps",
]);
const MOTION_CATEGORIES = new Set([
  "Transitions",
  "Backgrounds",
  "Numbers",
  "Loaders",
  "Hover",
]);

function inferKind(category) {
  if (category === "App screens") return "screen";
  if (BLOCK_CATEGORIES.has(category)) return "block";
  if (ILLUSTRATION_CATEGORIES.has(category)) return "illustration";
  if (MOTION_CATEGORIES.has(category)) return "motion";
  return "component";
}

function toPrimaryName(slug, kind, existingNames) {
  const acronyms = new Map([
    ["ai", "AI"],
    ["kpi", "KPI"],
    ["api", "API"],
    ["ui", "UI"],
    ["id", "ID"],
    ["cta", "CTA"],
    ["faq", "FAQ"],
    ["kbd", "Kbd"],
    ["otp", "OTP"],
    ["llm", "LLM"],
  ]);
  const base = slug
    .split("-")
    .map((part) => acronyms.get(part) || (part.charAt(0).toUpperCase() + part.slice(1)))
    .join("");
  let candidate = base;
  if (existingNames.has(candidate)) {
    candidate = kind === "screen" ? `${base}Screen` : `${base}Component`;
  }
  return candidate;
}

// Parse all upstream items from index-aucBiVQ_.js
const upstreamList = [];
const upstreamMap = new Map();
const slugRegex = /slug:`([^`]+)`/g;
let match;
while ((match = slugRegex.exec(indexCode)) !== null) {
  const slug = match[1];
  const nextSlugIdx = indexCode.indexOf("slug:`", match.index + 6);
  const block = indexCode.slice(
    match.index,
    nextSlugIdx === -1 ? match.index + 2400 : Math.min(nextSlugIdx, match.index + 2400)
  );
  const classicMatch = block.match(/Preview:.*?import\(`\.\/([^`]+)`\)/);
  if (!classicMatch) continue;

  const name = block.match(/name:`([^`]+)`/)?.[1] || slug;
  const description = block.match(/description:`([^`]+)`/)?.[1] || "";
  const category = block.match(/category:`([^`]+)`/)?.[1] || "Agents";
  const classicDemo = classicMatch[1];
  const cleanMatch = block.match(/clean:\{[^}]*Preview:.*?import\(`\.\/(demo\.clean-[^`]+)`\)/);
  const cleanDemo = cleanMatch ? cleanMatch[1] : null;
  const loadSource = block.match(/loadSource:\(\)=>.*?import\(`\.\/([^`]+)`\)/)?.[1] || null;
  const loadCleanSource = block.match(/clean:\{[\s\S]*?loadSource:\(\)=>.*?import\(`\.\/([^`]+)`\)/)?.[1] || null;
  const loadDocs = block.match(/loadDocs:\(\)=>.*?import\(`\.\/([^`]+)`\)/)?.[1] || null;
  const loadCleanDocs = block.match(/clean:\{[\s\S]*?loadDocs:\(\)=>.*?import\(`\.\/([^`]+)`\)/)?.[1] || null;
  const isPro = /\bpro:!0\b/.test(block);
  const addedMatch = block.match(/added:`([^`]+)`/);
  const addedAt = addedMatch ? addedMatch[1].slice(0, 10) : null;

  const item = {
    slug,
    name,
    kind: inferKind(category),
    category,
    description,
    isPro,
    addedAt,
    classicDemo,
    cleanDemo,
    loadSource,
    loadCleanSource,
    loadDocs,
    loadCleanDocs,
  };
  if (!upstreamMap.has(slug)) {
    upstreamMap.set(slug, item);
    upstreamList.push(item);
  }
}

console.log(`Parsed ${upstreamMap.size} upstream elements from index-BIaOzCBe.js`);

// Special secondary exports map
const specialExports = {
  "button": {
    classic: { inner: "n" },
    clean: { inner: "n" },
  },
  "context-menu": {
    classic: { inner: "k" },
    clean: { inner: "k" },
  },
  "dropdown-menu": {
    classic: { inner: "b" },
    clean: { inner: "v" },
  },
  "scroll-area": {
    classic: { inner: "d" },
    clean: { inner: "d" },
  },
  "skeleton": {
    classic: { inner: "i" },
    clean: { inner: "n" },
  },
  "hover-card": {
    classic: { inner: "l" },
    clean: { inner: "l" },
  },
  "color-picker": {
    classic: { inner: "a" },
    clean: { inner: "a" },
  },
  "stepper-form": {
    classic: { inner: "_", extras: "v as StepperField, y as StepperInput, x as StepperTags, S as StepperChoices, C as StepperReview" },
    clean: { inner: "_", extras: "v as StepperField, y as StepperInput, x as StepperTags, S as StepperChoices, C as StepperReview" },
  },
  "agent-cursors": {
    classic: { inner: "m", extras: "i as acceptSuggestion" },
    clean: { inner: "m", extras: "i as acceptSuggestion" },
  },
  "message-actions": {
    classic: { inner: "m", extras: "o as MessageText" },
    clean: { inner: "h", extras: "o as MessageText" },
  },
  "profile-menu": {
    classic: { inner: "o", extras: "l as SettingsIcon, f as LogoutIcon" },
    clean: { inner: "o", extras: "l as SettingsIcon, f as LogoutIcon" },
  },
  "tool-call-card": {
    classic: { inner: "i", extras: "a as ToolCallGroup" },
    clean: { inner: "r", extras: "n as ToolCallGroup" },
  },
  "data-table": {
    classic: { inner: "m", extras: "b as TextColumnIcon, x as TagColumnIcon" },
    clean: { inner: "o", extras: "n as TextColumnIcon, r as TagColumnIcon" },
  },
  "app-shell-flat": {
    classic: { inner: "p", extras: "o as WorkspacePanel" },
  },
  "app-shell": {
    classic: { inner: "o", extras: "a as WorkspacePanel" },
  },
  "toaster": {
    clean: { inner: "A", extras: "y as toast, A as Toaster" },
  },
};

function getInnerComponent(fileCode, slug) {
  if (slug === "metrics-dashboard") return "T";

  const exportDefaultMatch = fileCode.match(/export\s*\{([^}]+)\}/);
  let defaultIdent = null;
  if (exportDefaultMatch) {
    for (const part of exportDefaultMatch[1].split(",")) {
      const m = part.trim().match(/^([a-zA-Z0-9_$]+)\s+as\s+default$/);
      if (m) defaultIdent = m[1];
    }
  }
  if (!defaultIdent) {
    const directDefault = fileCode.match(/export\s+default\s+([a-zA-Z0-9_$]+);/);
    if (directDefault) defaultIdent = directDefault[1];
  }
  if (!defaultIdent) return null;

  const fnRegex = new RegExp(
    "(?:function\\s+" +
      defaultIdent +
      "\\s*\\([^)]*\\)|var\\s+" +
      defaultIdent +
      "\\s*=\\s*function|const\\s+" +
      defaultIdent +
      "\\s*=\\s*\\([^)]*\\)\\s*=>)\\s*\\{([\\s\\S]*?)(?:\\n\\}\\s*export|\\}\\s*export|\\}\\s*function|\\}\\s*var|\\}\\s*const)"
  );
  const fnMatch = fileCode.match(fnRegex);
  if (!fnMatch) return defaultIdent;
  const fnBody = fnMatch[1];

  const htmlTags = new Set([
    "`div`","\"div\"","`span`","\"span\"","`section`","\"section\"","`main`","\"main\"","`p`","\"p\"",
    "`button`","\"button\"","`svg`","\"svg\"","`a`","\"a\"","`ul`","\"ul\"","`li`","\"li\"","`ol`","\"ol\"",
    "`h1`","\"h1\"","`h2`","\"h2\"","`h3`","\"h3\"","`h4`","\"h4\"","`input`","\"input\"","`label`","\"label\"",
    "`form`","\"form\"","`header`","\"header\"","`footer`","\"footer\"","`nav`","\"nav\"","`aside`","\"aside\"",
    "`article`","\"article\"","`table`","\"table\"","`tbody`","\"tbody\"","`thead`","\"thead\"","`tr`","\"tr\"",
    "`td`","\"td\"","`th`","\"th\""
  ]);

  const jsxCalls = [...fnBody.matchAll(/\(0,\s*[a-zA-Z0-9_$]+(?:\.jsx|\.jsxs)\)\s*\(\s*([a-zA-Z0-9_$]+)\s*,\s*\{/g)]
    .map((m) => m[1])
    .filter((name) => !htmlTags.has(name) && !name.startsWith("`") && !name.startsWith("\"") && name !== "Fragment" && !name.endsWith(".Fragment"));

  if (jsxCalls.length === 0) {
    return defaultIdent;
  }
  return jsxCalls[jsxCalls.length - 1];
}

function patchChunk(fileName, slug, variant) {
  const filePath = path.join(engineDir, fileName);
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  let content = fs.readFileSync(filePath, "utf8");
  const special = specialExports[slug]?.[variant];

  // Special case: toaster clean must export toast and Toaster
  if (slug === "toaster" && variant === "clean") {
    if (!content.includes("y as toast")) {
      content = content.replace(/\nexport \{[^}]*__InnerComponent[^}]*\};\s*$/, "");
      content = `${content}\nexport { ${special.inner} as __InnerComponent, ${special.extras} };\n`;
      fs.writeFileSync(filePath, content, "utf8");
    }
    return;
  }

  if (content.includes("__InnerComponent")) {
    return;
  }

  let inner = special ? special.inner : getInnerComponent(content, slug);
  if (!inner) {
    throw new Error(`Could not determine inner component for ${slug} (${fileName})`);
  }

  let extraExports = special && special.extras ? `, ${special.extras}` : "";
  content = `${content}\nexport { ${inner} as __InnerComponent${extraExports} };\n`;
  fs.writeFileSync(filePath, content, "utf8");
}

// 1. Patch all chunks
console.log("Patching chunks with __InnerComponent...");
let patchedCount = 0;
for (const item of upstreamList) {
  patchChunk(item.classicDemo, item.slug, "classic");
  patchedCount++;
  if (item.cleanDemo) {
    patchChunk(item.cleanDemo, item.slug, "clean");
    patchedCount++;
  }
}
console.log(`Successfully patched/verified ${patchedCount} chunk files.`);

// Update toaster-core.js
const toasterUp = upstreamMap.get("toaster");
if (toasterUp?.cleanDemo) {
  fs.writeFileSync(
    path.join(engineDir, "toaster-core.js"),
    `/**\n * Toaster Core — Clean, zero-DOM-leak Toaster and toast primitive\n */\nexport { Toaster, toast } from "./${toasterUp.cleanDemo}";\nexport { default } from "./${toasterUp.cleanDemo}";\n`,
    "utf8"
  );
  console.log(`Updated toaster-core.js -> ${toasterUp.cleanDemo}`);
}

// 2. Update src/component-manifest.json
const manifestPath = path.resolve("src/component-manifest.json");
const oldManifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const existingPrimaryNames = new Set(oldManifest.map((m) => m.primary));
const existingSlugs = new Set(oldManifest.map((m) => m.slug));

const updatedManifest = oldManifest.map((item) => {
  const up = upstreamMap.get(item.slug);
  if (!up) return item;
  return {
    ...item,
    name: up.name || item.name,
    kind: up.kind || item.kind,
    classic: up.classicDemo,
    clean: up.cleanDemo || item.clean || null,
  };
});

const addedItems = [];
for (const up of upstreamList) {
  if (existingSlugs.has(up.slug)) continue;
  const primary = toPrimaryName(up.slug, up.kind, existingPrimaryNames);
  existingPrimaryNames.add(primary);
  const entry = {
    slug: up.slug,
    name: up.name,
    kind: up.kind,
    primary,
    exports: [],
    classic: up.classicDemo,
    clean: up.cleanDemo || null,
  };
  updatedManifest.push(entry);
  addedItems.push({ ...entry, up });
}

fs.writeFileSync(manifestPath, JSON.stringify(updatedManifest, null, 2) + "\n", "utf8");
console.log(
  `Updated component-manifest.json: ${updatedManifest.length} total elements (+${addedItems.length} new), ${updatedManifest.filter((m) => m.clean).length} clean variants.`
);

// 3. Generate strict contracts for newly added items (if contract doesn't exist yet)
const contractsDir = path.resolve("src/contracts");
let generatedContracts = 0;
for (const { slug, primary, up } of addedItems) {
  const contractPath = path.join(contractsDir, `${slug}.d.ts`);
  if (fs.existsSync(contractPath)) continue;

  const desc = (up.description || up.name).replace(/\*\//g, "* /");
  const dts = `import * as React from "react";

export interface ${primary}Props extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * ${up.name} — ${desc}
 */
export declare const ${primary}: React.FC<${primary}Props | (Partial<${primary}Props> & { demo: true })>;
export declare const ${primary}Raw: React.FC<${primary}Props>;
export declare const ${primary}Demo: React.FC<Partial<${primary}Props>>;

export default ${primary};
`;
  fs.writeFileSync(contractPath, dts, "utf8");
  generatedContracts++;
}
console.log(`Generated ${generatedContracts} new strict .d.ts contracts.`);

// 4. Update src/affectui-engine/catalog.js
const catalogPath = path.resolve("src/affectui-engine/catalog.js");
let catalogContent = fs.readFileSync(catalogPath, "utf8");

// Update existing entries in catalog.js
for (const up of upstreamList) {
  if (!existingSlugs.has(up.slug)) continue;
  const slugRegex = new RegExp(`slug:\\s*"${up.slug}"[\\s\\S]*?\\n\\s*\\}`, "g");
  catalogContent = catalogContent.replace(slugRegex, (block) => {
    let updated = block.replace(/loadClassic:\s*\(\)\s*=>\s*import\("[^"]+"\)/, `loadClassic: () => import("./${up.classicDemo}")`);
    if (up.cleanDemo) {
      if (/loadClean:\s*\(\)\s*=>\s*import\("[^"]+"\)/.test(updated)) {
        updated = updated.replace(/loadClean:\s*\(\)\s*=>\s*import\("[^"]+"\)/, `loadClean: () => import("./${up.cleanDemo}")`);
        updated = updated.replace(/\n\s*loadClean:\s*null,?/g, "");
      } else if (/loadClean:\s*null/.test(updated)) {
        updated = updated.replace(/loadClean:\s*null/, `loadClean: () => import("./${up.cleanDemo}")`);
      } else {
        updated = updated.replace(/loadClassic:[^,\n]+,?/, (m) => `${m.replace(/,$/, "")},\n    loadClean: () => import("./${up.cleanDemo}"),`);
      }
    }
    if (up.loadSource) {
      if (/loadSource:/.test(updated)) {
        updated = updated.replace(/loadSource:\s*\(\)\s*=>\s*import\("[^"]+"\)\.then\(m => m\.default\)/, `loadSource: () => import("./${up.loadSource}").then(m => m.default)`);
      }
    }
    if (up.loadCleanSource) {
      if (/loadCleanSource:/.test(updated)) {
        updated = updated.replace(/loadCleanSource:\s*\(\)\s*=>\s*import\("[^"]+"\)\.then\(m => m\.default\)/, `loadCleanSource: () => import("./${up.loadCleanSource}").then(m => m.default)`);
      }
    }
    if (up.loadDocs) {
      if (/loadDocs:/.test(updated)) {
        updated = updated.replace(/loadDocs:\s*\(\)\s*=>\s*import\("[^"]+"\)\.then\(m => m\.docs\)/, `loadDocs: () => import("./${up.loadDocs}").then(m => m.docs)`);
      }
    }
    if (up.loadCleanDocs) {
      if (/loadCleanDocs:/.test(updated)) {
        updated = updated.replace(/loadCleanDocs:\s*\(\)\s*=>\s*import\("[^"]+"\)\.then\(m => m\.docs\)/, `loadCleanDocs: () => import("./${up.loadCleanDocs}").then(m => m.docs)`);
      }
    }
    return updated;
  });
}

// Append new entries to catalog.js before closing `];`
if (addedItems.length > 0) {
  const newCatalogBlocks = addedItems
    .map(({ up }) => {
      const lines = [
        `  {`,
        `    slug: ${JSON.stringify(up.slug)},`,
        `    name: ${JSON.stringify(up.name)},`,
        `    kind: ${JSON.stringify(up.kind)},`,
        `    category: ${JSON.stringify(up.category)},`,
        `    description: ${JSON.stringify(up.description)},`,
        `    isPro: ${up.isPro ? "true" : "false"},`,
        `    isNew: true,`,
        ...(up.addedAt ? [`    addedAt: ${JSON.stringify(up.addedAt)},`] : []),
        `    loadClassic: () => import("./${up.classicDemo}")${up.cleanDemo || up.loadSource || up.loadDocs ? "," : ""}`,
      ];
      const optionals = [];
      if (up.cleanDemo) optionals.push(`    loadClean: () => import("./${up.cleanDemo}")`);
      if (up.loadSource) optionals.push(`    loadSource: () => import("./${up.loadSource}").then(m => m.default)`);
      if (up.loadCleanSource) optionals.push(`    loadCleanSource: () => import("./${up.loadCleanSource}").then(m => m.default)`);
      if (up.loadDocs) optionals.push(`    loadDocs: () => import("./${up.loadDocs}").then(m => m.docs)`);
      if (up.loadCleanDocs) optionals.push(`    loadCleanDocs: () => import("./${up.loadCleanDocs}").then(m => m.docs)`);
      if (optionals.length > 0) {
        lines.push(optionals.join(",\n"));
      }
      lines.push(`  }`);
      return lines.join("\n");
    })
    .join(",\n");

  const closeIdx = catalogContent.lastIndexOf("\n];");
  if (closeIdx === -1) throw new Error("Could not find closing ]; in catalog.js");
  const prefix = catalogContent.slice(0, closeIdx).replace(/,\s*$/, "");
  catalogContent =
    prefix +
    ",\n" +
    newCatalogBlocks +
    catalogContent.slice(closeIdx);
}

fs.writeFileSync(catalogPath, catalogContent, "utf8");
console.log(`Updated src/affectui-engine/catalog.js (+${addedItems.length} new entries).`);
