// 施工実績を、JavaScript を実行しないクローラーにも読める形で書き出す。
// - works.html : ItemList の構造化データ（AUTO:WORKS-LD マーカー間）
// - index.html : 全国実績マップの静的な一覧（AUTO:MAP-STATIC マーカー間）
// 元データは assets/works-data.js（window.ALLLIGHT_MAP_DATA）。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(ROOT, "assets/works-data.js"), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const data = sandbox.window.ALLLIGHT_MAP_DATA || [];

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

function replaceBetween(html, startMark, endMark, inner) {
  const a = html.indexOf(startMark), b = html.indexOf(endMark);
  if (a < 0 || b < 0 || b < a) return null;
  return html.slice(0, a + startMark.length) + "\n" + inner + "\n" + html.slice(b);
}

// 1) works.html : ItemList
{
  const f = join(ROOT, "works.html");
  if (existsSync(f)) {
    const items = data.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Project",
        name: plain(p.name),
        description: plain(p.desc) || undefined,
        location: { "@type": "Place", name: plain(p.pref) },
        ...(p.client ? { funder: { "@type": "Organization", name: plain(p.client) } } : {}),
        ...(p.status ? { additionalProperty: { "@type": "PropertyValue", name: "ステータス", value: plain(p.status) } } : {}),
      },
    }));
    const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "株式会社オールライトの公共工事 施工実績", numberOfItems: items.length, itemListElement: items }, null, 1);
    const block = `<script type="application/ld+json">\n${ld}\n</script>`;
    let html = readFileSync(f, "utf8");
    const out = replaceBetween(html, "<!-- AUTO:WORKS-LD:START -->", "<!-- AUTO:WORKS-LD:END -->", block);
    if (out) writeFileSync(f, out);
    else console.warn("⚠️  works.html に AUTO:WORKS-LD マーカーがありません（スキップ）");
  }
}

// 2) index.html : 静的な実績一覧（地域ごと）
{
  const f = join(ROOT, "index.html");
  if (existsSync(f)) {
    const byPref = {};
    data.forEach((p) => { if (!p.pref) return; (byPref[p.pref] = byPref[p.pref] || []).push(p); });
    const prefs = Object.keys(byPref).sort();
    const body = `<div class="jm-static" style="margin-top:2rem; font-size:.9rem; line-height:1.9; color:rgba(255,255,255,.85);">
  <p style="font-weight:700; margin-bottom:.6rem;">全国の施工実績（${prefs.length}都道府県・${data.length}件）</p>
  <ul style="list-style:none; padding:0; display:grid; gap:.8rem;">
${prefs.map((pref) => `    <li><b>${esc(pref)}（${byPref[pref].length}件）</b>：${byPref[pref].map((p) => esc(plain(p.name))).join("、")}</li>`).join("\n")}
  </ul>
</div>`;
    let html = readFileSync(f, "utf8");
    const out = replaceBetween(html, "<!-- AUTO:MAP-STATIC:START -->", "<!-- AUTO:MAP-STATIC:END -->", body);
    if (out) writeFileSync(f, out);
    else console.warn("⚠️  index.html に AUTO:MAP-STATIC マーカーがありません（スキップ）");
  }
}
console.log(`✅ 施工実績（${data.length}件）を works.html の構造化データ、index.html の静的一覧に書き出しました。`);
