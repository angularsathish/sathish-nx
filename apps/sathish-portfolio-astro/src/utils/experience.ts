const EXP_START = '2018-04-01';

export function getExpYears(): number {
  const s = new Date(EXP_START), n = new Date();
  let y = n.getFullYear() - s.getFullYear();
  if (n.getMonth() < s.getMonth() || (n.getMonth() === s.getMonth() && n.getDate() < s.getDate())) y--;
  return y;
}
