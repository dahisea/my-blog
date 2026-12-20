#!/usr/bin/env node
/**
 * Build or serve one of the standalone Halo → Hugo ports.
 *
 *   node scripts/theme-preview.mjs build [halo-sakura|halo-aurora|halo-higan]
 *   node scripts/theme-preview.mjs serve [halo-sakura|halo-aurora|halo-higan] [port]
 *
 * Each port has its own config dir (config/ports/<name>/_default) which mounts
 * the real content/ but deliberately keeps Blowfish's root layouts out.
 * Set HUGO_BIN when Hugo is not on PATH.
 */
import { spawn, spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const themes = ["halo-sakura", "halo-aurora", "halo-higan"];
const defaultPorts = {
  "halo-sakura": 4173,
  "halo-aurora": 4174,
  "halo-higan": 4175,
};
const hugo = process.env.HUGO_BIN || "hugo";
const [command = "build", requested, ...rest] = process.argv.slice(2);

function explain(error) {
  if (error && error.code === "ENOENT") {
    console.error(
      [
        `未找到 Hugo 可执行文件：${hugo}`,
        "请把 Hugo 加入 PATH，或设置环境变量 HUGO_BIN 指向 hugo 可执行文件。",
        "PowerShell 示例：$env:HUGO_BIN = 'C:\\tools\\hugo.exe'; npm run theme:build",
      ].join("\n"),
    );
    process.exit(127);
  }
  throw error;
}

function configDir(name) {
  return path.join(root, "config", "ports", name) + path.sep;
}

function assertTheme(name) {
  if (!themes.includes(name)) {
    console.error(`未知主题：${name}。可选：${themes.join("、")}`);
    process.exit(2);
  }
}

function build(name) {
  const destination = path.join(root, ".theme-preview", name);
  rmSync(destination, { recursive: true, force: true });
  console.log(`\n▶ 构建 ${name} → ${path.relative(root, destination)}`);
  const result = spawnSync(
    hugo,
    [
      "--source",
      root,
      "--configDir",
      configDir(name),
      "--destination",
      destination,
      "--cleanDestinationDir",
      "--gc",
      "--minify",
    ],
    { stdio: "inherit" },
  );
  if (result.error) explain(result.error);
  return result.status === 0;
}

function serve(name, portArg) {
  const port = String(portArg || process.env.PORT || defaultPorts[name]);
  console.log(`\n▶ 预览 ${name}：http://127.0.0.1:${port}/  （Ctrl+C 结束）`);
  const child = spawn(
    hugo,
    [
      "server",
      "--source",
      root,
      "--configDir",
      configDir(name),
      "--bind",
      "127.0.0.1",
      "--port",
      port,
      "--baseURL",
      `http://127.0.0.1:${port}/`,
    ],
    { stdio: "inherit" },
  );
  child.on("error", explain);
  child.on("exit", (code) => process.exit(code ?? 0));
}

if (command === "build") {
  const targets = requested ? [requested] : themes;
  targets.forEach(assertTheme);
  let ok = true;
  for (const name of targets) ok = build(name) && ok;
  if (!ok) {
    console.error("\n有主题构建失败，请查看上方 Hugo 输出。");
    process.exit(1);
  }
  console.log(`\n✓ 完成：${targets.join("、")}`);
} else if (command === "serve") {
  const name = requested || themes[0];
  assertTheme(name);
  serve(name, rest[0]);
} else {
  console.error("用法：node scripts/theme-preview.mjs <build|serve> [主题名] [端口]");
  process.exit(2);
}
