import {existsSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {resolve, sep} from "node:path";
import {workEntries} from "../lib/works.ts";

// 写真の指定ミス・URL重複を公開前に検出します。
const media = fileURLToPath(new URL("../public/media/", import.meta.url));
const errors = [];
const slugs = new Set();
for (const [index, work] of workEntries.entries()) {
  const label = work.name || `${index + 1}件目`;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(work.slug)) errors.push(`${label}: slug は半角英小文字・数字・ハイフンで指定してください。`);
  if (slugs.has(work.slug)) errors.push(`${label}: slug「${work.slug}」が重複しています。`);
  slugs.add(work.slug);
  if (typeof work.published !== "boolean") errors.push(`${label}: published は true / false で指定してください。`);
  if (!work.published) continue;
  for (const key of ["name", "area", "category", "image", "scope", "text"]) {
    if (typeof work[key] !== "string" || !work[key].trim()) errors.push(`${label}: ${key} が未入力です。`);
  }
  for (const key of ["image", "before", "progress"]) {
    const filename = work[key];
    if (key !== "image" && filename === null) continue;
    if (typeof filename !== "string" || !filename.trim()) {
      errors.push(`${label}: ${key} は画像名、写真なしの場合は null にしてください。`);
      continue;
    }
    const target = resolve(media, filename);
    if (!target.startsWith(resolve(media) + sep) || !existsSync(target)) errors.push(`${label}: public/media/${filename} が見つかりません。`);
  }
}
if (errors.length) {
  console.error("施工事例の設定を確認してください：\n" + errors.map(error => `・${error}`).join("\n"));
  process.exit(1);
}
console.log(`施工事例の確認完了：公開 ${workEntries.filter(work => work.published).length}件 / 下書き ${workEntries.filter(work => !work.published).length}件`);
