import assert from "node:assert/strict";
import {getExperienceYears} from "../lib/experience.ts";

for (const [date, expected] of [
  ["2026-12-19T00:00:00+09:00", 13],
  ["2027-01-17T23:59:59.999+09:00", 13],
  ["2027-01-18T00:00:00+09:00", 14],
  ["2027-01-17T15:00:00Z", 14],
  ["2028-01-17T23:59:59+09:00", 14],
  ["2028-01-18T00:00:00+09:00", 15],
  ["2030-02-01T00:00:00+09:00", 17],
]) {
  assert.equal(getExperienceYears(new Date(date)), expected, date);
}
console.log("経験年数：日本時間の1月18日境界と複数年の7ケースが成功");
