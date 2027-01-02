#!/usr/bin/env node
/**
 * Instagram API with Unified Login から @alllight2018 の最新投稿を取得。
 * GitHub Actions Secrets: IG_TOKEN（システムユーザーアクセストークン）, IG_USER_ID（InstagramアカウントID）。
 * instagram_basic 権限が必要。公開HTMLやログにトークンは出力しない。
 * 未設定・取得失敗時は最後に取得した投稿データを維持する。
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// 取得の結果を data/instagram-status.json に残す（GitHub Actionsが読み、失敗時にIssueを作る）。トークンは書かない。
async function writeStatus(ok, reason) {
  const body = { checked_at: new Date().toISOString(), ok, problem: !ok, reason };
  await writeFile(join(dirname(fileURLToPath(import.meta.url)), "..", "data", "instagram-status.json"), JSON.stringify(body, null, 2) + "\n", "utf8").catch(() => {});
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const IG_TOKEN = process.env.IG_TOKEN?.trim();
const IG_USER_ID = process.env.IG_USER_ID?.trim();
const PROFILE = "https://www.instagram.com/alllight2018/";
const USERNAME = "alllight2018";
const VERSION = "v27.0";

async function graph(path, params) {
  const url = new URL("https://graph.facebook.com/" + VERSION + "/" + path);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const res = await fetch(url, {
    headers: { Authorization: "Bearer " + IG_TOKEN },
    signal: AbortSignal.timeout(20000),
    redirect: "error"
  });
  const json = await res.json();
  if (!res.ok || json.error) {
    // APIレスポンス本文には認証情報が含まれる場合があるためログに出さない。
    const code = Number.isInteger(json.error?.code) ? json.error.code : "unknown";
    throw new Error("Instagram API HTTP " + res.status + " / code " + code);
  }
  return json;
}

function safeHttps(value, instagramOnly = false) {
  if (typeof value !== "string" || value.includes(IG_TOKEN)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password &&
      (!instagramOnly || url.hostname === "www.instagram.com" || url.hostname === "instagram.com");
  } catch { return false; }
}

async function main() {
  if (!IG_TOKEN || !IG_USER_ID) {
    console.log("Instagram取得スキップ: IG_TOKEN / IG_USER_ID 未設定。既存データを維持。");
    await writeStatus(false, "not_configured");
    return;
  }
  if (!/^\d+$/.test(IG_USER_ID)) throw new Error("IG_USER_ID must contain only digits");
  const account = await graph(IG_USER_ID, { fields: "username" });
  if (String(account.username || "").toLowerCase() !== USERNAME) {
    throw new Error("Instagram account does not match @alllight2018");
  }
  const json = await graph(IG_USER_ID + "/media", {
    fields: "id,media_type,media_url,thumbnail_url,permalink,caption,timestamp",
    limit: "12"
  });
  const posts = (Array.isArray(json.data) ? json.data : [])
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
    .map((m) => ({
      image: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url,
      permalink: m.permalink,
      caption: String(m.caption || "").includes(IG_TOKEN) ? "" : Array.from(m.caption || "").slice(0, 80).join("")
    }))
    .filter((m) => safeHttps(m.image) && safeHttps(m.permalink, true) && !m.caption.includes(IG_TOKEN))
    .slice(0, 6);
  if (!posts.length) throw new Error("No usable Instagram media returned");
  const outPath = join(ROOT, "data", "instagram.json");
  let existing = {};
  try { existing = JSON.parse(await readFile(outPath, "utf8")); } catch {}
  const data = { ...existing, profile: PROFILE, posts, updated_at: new Date().toISOString() };
  await writeFile(outPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log("Instagram投稿 " + posts.length + " 件を更新しました。");
  await writeStatus(true, null);
}

main().catch(async (e) => {
  // 想定内のエラーのみ表示。URLやレスポンス本文は出力しない。
  const message = String(e?.message || "");
  const known = /^Instagram API HTTP [0-9]+ . code (?:[0-9]+|unknown)$/.test(message) ||
    ["Instagram account does not match @alllight2018", "No usable Instagram media returned", "IG_USER_ID must contain only digits"].includes(message);
  console.warn("::warning::Instagram取得に失敗しました。既存データを維持します。" + (known ? " " + message : ""));
  await writeStatus(false, known ? "api_error" : "unknown_error");
});
