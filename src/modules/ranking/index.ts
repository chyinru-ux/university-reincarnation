export function drawRankPercentile(random = Math.random): number {
  return Math.floor(random() * 100) + 1;
}

export function rankLabel(percentile: number): string {
  if (percentile <= 5) return "學業天賦突出";
  if (percentile <= 20) return "學業表現優秀";
  if (percentile <= 50) return "穩定發揮";
  return "還有很多可能性";
}
