// 2026年12月の確認時点で13年。毎年1月18日（日本時間）に加算します。
// 次の更新は2027年1月18日に14年です。会社の設立年月とは別の値です。
export const BASE_EXPERIENCE_YEARS = 13;
export function getExperienceYears(now: Date = new Date()): number {
  const japanDate = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const year = japanDate.getUTCFullYear();
  const anniversaryPassed = japanDate.getUTCMonth() > 0 || japanDate.getUTCDate() >= 18;
  const lastAnniversaryYear = year - (anniversaryPassed ? 0 : 1);
  return BASE_EXPERIENCE_YEARS + Math.max(0, lastAnniversaryYear - 2026);
}
