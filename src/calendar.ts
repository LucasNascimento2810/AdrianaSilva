// Datas civis locais; o meio-dia evita a troca de data no horário de verão.
export function dayKey(date = new Date()) {
  return [date.getFullYear(), two(date.getMonth() + 1), two(date.getDate())].join('-');
}
export function two(n: number) {
  return String(n).padStart(2, '0');
}
export function fromKey(key: string) {
  return new Date(key + 'T12:00:00');
}
export function shift(key: string, n: number) {
  const date = fromKey(key);
  date.setDate(date.getDate() + n);
  return dayKey(date);
}
export const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
export const months = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];
export function week(key: string) {
  const first = shift(key, -((fromKey(key).getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => shift(first, i));
}
export function readable(key: string) {
  const d = fromKey(key);
  return `${d.getDate()} de ${months[d.getMonth()]}`;
}
export const ageText = (age: number) => (age === 1 ? '1 mês' : `${age} meses`);
