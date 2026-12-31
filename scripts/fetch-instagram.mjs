#!/usr/bin/env node
/**
 * fetch-instagram.mjs
 * ------------------------------------------------------------------
 * Instagram Graph API から @alllight2018 の最新投稿を取得し、
 * data/instagram.json を更新します（トップ・採用ページに反映）。
 *
 * 必要な環境変数:
 *   IG_TOKEN     … 長期アクセストークン
 *   IG_USER_ID   … InstagramビジネスアカウントのユーザーID
 *
 * 取得後の状態（成功／失敗／トークンの期限）は data/instagram-status.json
 * に書き出します。このファイルは GitHub Actions が読み、問題があれば
 * 通知（Issue作成）に使います。サイトには含めません（.gitignore 済み）。
 *
 * トークンの値は、ログ・状態ファイルのどちらにも書きません。
 * ------------------------------------------------------------------
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const IG_TOKEN = process.env.IG_TOKEN;
const IG_USER_ID = process.env.IG_USER_ID;
const PROFILE = process.env.IG_PROFILE || "https://www.instagram.com/alllight2018/";
const API = "https://graph.facebook.com/v20.0";
const WARN_DAYS = 14; // 期限の何日前から警告するか

const statusPath = join(ROOT, "data", "instagram-status.json");

async function writeStatus(status) {
  const body = { checked_at: new Date().toISOString(), ...status };
  await writeFile(statusPath, JSON.stringify(body, null, 2) + "\n", "utf8");
}

// トークンの期限を調べる（トークン自身で debug_token を呼ぶ）
async function checkTokenExpiry() {
  const url = `${API}/debug_token?input_token=${encodeURIComponent(IG_TOKEN)}&access_token=${encodeURIComponent(IG_TOKEN)}`;
  const res = await fetch(url);
  if (!res.ok) return { valid: false, days_left: null };
  const json = await res.json();
  const d = json.data || {};
  if (d.is_valid === false) return { valid: false, days_left: null };
  // expires_at が 0 の場合は無期限
  if (!d.expires_at) return { valid: true, days_left: null, never_expires: true };
  const daysLeft = Math.floor((d.expires_at * 1000 - Date.now()) / 86400000);
  return { valid: true, days_left: daysLeft, expires_at: new Date(d.expires_at * 1000).toISOString() };
}

async function main() {
  if (!IG_TOKEN || !IG_USER_ID) {
    console.log("ℹ️  IG_TOKEN / IG_USER_ID 未設定のため、Instagram取得をスキップします（フォールバック投稿を使用）。");
    await writeStatus({ ok: false, problem: true, reason: "not_configured", message: "IG_TOKEN / IG_USER_ID が未設定です。" });
    return;
  }

  // 1) トークンの期限チェック
  let expiry = { valid: false, days_left: null };
  try {
    expiry = await checkTokenExpiry();
  } catch (e) {
    console.warn("⚠️  トークンの期限を確認できませんでした。");
  }

  // 2) 投稿の取得
  const fields = "id,media_type,media_url,thumbnail_url,permalink,caption,timestamp";
  const url = `${API}/${IG_USER_ID}/media?fields=${fields}&limit=12&access_token=${encodeURIComponent(IG_TOKEN)}`;
  let res;
  try {
    res = await fetch(url);
  } catch (e) {
    await writeStatus({ ok: false, problem: true, reason: "network", message: "Instagramへの接続に失敗しました。", token: expiry });
    console.error("⚠️  Instagramへの接続に失敗しました。据え置きます。");
    return;
  }
  if (!res.ok) {
    await writeStatus({ ok: false, problem: true, reason: "api_error", http_status: res.status, message: `Instagram取得に失敗（${res.status}）。`, token: expiry });
    console.error(`⚠️  Instagram取得に失敗 (${res.status})。据え置きます。`);
    return;
  }
  const json = await res.json();
  const posts = (json.data || [])
    .filter((m) => m.media_type !== "VIDEO" || m.thumbnail_url)
    .slice(0, 6)
    .map((m) => ({
      image: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url,
      permalink: m.permalink,
      caption: (m.caption || "").slice(0, 80)
    }));
  if (!posts.length) {
    await writeStatus({ ok: false, problem: true, reason: "no_posts", message: "取得できた投稿が0件でした。", token: expiry });
    console.warn("⚠️  取得できた投稿が0件。据え置きます。");
    return;
  }

  const outPath = join(ROOT, "data", "instagram.json");
  let existing = {};
  try { existing = JSON.parse(await readFile(outPath, "utf8")); } catch {}
  const data = { ...existing, profile: PROFILE, posts, updated_at: new Date().toISOString() };
  await writeFile(outPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`✅ Instagram投稿 ${posts.length} 件を data/instagram.json に更新しました。`);

  // 3) トークンの期限が近い／無効なら、状態に残す（投稿の取得は成功扱い）
  const expiring = !expiry.valid || (expiry.days_left !== null && expiry.days_left <= WARN_DAYS);
  await writeStatus({
    ok: true,
    problem: expiring,
    reason: expiring ? (expiry.valid ? "token_expiring" : "token_invalid") : null,
    message: expiring
      ? (expiry.valid ? `トークンの期限まで${expiry.days_left}日です。更新してください。` : "トークンが無効です。取り直してください。")
      : null,
    token: expiry,
    posts_count: posts.length
  });
}

main().catch(async (e) => {
  console.error(e);
  try { await writeStatus({ ok: false, problem: true, reason: "script_error", message: "取得処理でエラーが起きました。" }); } catch {}
  process.exit(1);
});
