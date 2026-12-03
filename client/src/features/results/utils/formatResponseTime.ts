export const formatResponseTime = (seconds: number): string => {
  if (!Number.isFinite(seconds) || seconds <= 0) return "—";

  const whole = Math.floor(seconds);
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const remainingSeconds = whole % 60;
  const parts: string[] = [];

  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}m`);
  if (remainingSeconds || parts.length === 0)
    parts.push(`${remainingSeconds}s`);

  return parts.join(" ");
};
