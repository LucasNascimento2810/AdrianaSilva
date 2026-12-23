import { categories, examples, type Activity } from './catalog';
import { fromKey, shift } from './calendar';

export type Entry = {
  id: string;
  date: string;
  feeling: string;
  title: string;
  art: number;
  note?: string;
};
export type LinkKind = 'Brinquedo' | 'Afiliado' | 'Indicação' | 'Patrocínio';
export type Referral = {
  id: string;
  name: string;
  kind: LinkKind;
  url: string;
  description: string;
  min: number;
  max: number;
  art: number;
};
export type Guidance = { question: string; yes: string; other: string };
export type Profile = { adult: string; baby: string; age: number };
export type AdminProps = {
  state: State;
  update: (s: State) => void;
  notify: (message: string) => void;
};
export type State = {
  profile: Profile;
  likes: string[];
  history: Entry[];
  reminder?: string;
  focus?: { start: string; age: number; ids: string[] };
  referrals?: Referral[];
  consultation?: { url: string; benefit: string };
  guidance?: Record<string, Guidance>;
  feedback?: { rating: string; comment: string }[];
  drafts: Activity[];
  published: Activity[];
  schedules: Record<string, string[]>;
};
export function initial(): State {
  return {
    profile: { adult: 'Marina', baby: 'Léo', age: 7 },
    likes: [],
    history: [],
    drafts: [],
    published: [],
    schedules: {},
  };
}
export function catalog(state: State) {
  const all = new Map(examples.map((a) => [a.id, a]));
  state.published.forEach((a) => all.set(a.id, a));
  return Array.from(all.values());
}
export function byAge(state: State, age = state.profile.age) {
  return catalog(state).filter((a) => a.min <= age && age <= a.max);
}
export function routine(state: State, date: string) {
  const d = fromKey(date),
    list = byAge(state);
  const focus = state.focus;
  if (
    focus &&
    focus.age === state.profile.age &&
    date >= focus.start &&
    date <= shift(focus.start, 1)
  ) {
    const chosen = focus.ids
      .map((id) => list.find((a) => a.id === id))
      .filter((a): a is Activity => !!a);
    if (chosen.length) return chosen.slice(0, 2);
  }
  const plan = state.schedules[`${state.profile.age}:${d.getDay()}`];
  if (plan) {
    const chosen = plan
      .map((id) => list.find((a) => a.id === id))
      .filter((a): a is Activity => !!a);
    if (chosen.length) return chosen.slice(0, 3);
  }
  // A primeira atividade é o destaque editorial. As outras duas alternam diariamente.
  const [first, ...others] = list;
  if (!first) return [];
  const offset =
    Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) % others.length;
  return [first, ...others.slice(offset), ...others.slice(0, offset)].slice(0, 3);
}
export function logEntry(
  state: State,
  a: Activity,
  date: string,
  feeling: string,
  note = '',
): State {
  const fresh = {
    id: a.id,
    date,
    feeling,
    title: a.title,
    art: a.art,
    note: note.trim().slice(0, 320),
  };
  return {
    ...state,
    history: [fresh, ...state.history.filter((h) => h.id !== a.id || h.date !== date)],
  };
}
export function validLink(input: string) {
  try {
    const u = new URL(input);
    return u.protocol === 'https:' && !!u.hostname && !u.username && !u.password;
  } catch {
    return false;
  }
}
function validText(t: unknown, max = 240) {
  return typeof t === 'string' && !!t.trim() && t.length <= max;
}
function within(n: unknown, min: number, max: number) {
  return typeof n === 'number' && Number.isInteger(n) && n >= min && n <= max;
}
export function valid(a: Activity) {
  return (
    a &&
    validText(a.title, 60) &&
    within(a.min, 0, 18) &&
    within(a.max, a.min, 18) &&
    within(a.minutes, 1, 30) &&
    within(a.art, 0, 9) &&
    categories.includes(a.category) &&
    validText(a.material) &&
    validText(a.tip) &&
    Array.isArray(a.steps) &&
    within(a.steps.length, 1, 8) &&
    a.steps.every((s) => validText(s)) &&
    (a.video === undefined ||
      a.video === '' ||
      (validText(a.video, 1024) && /^https:\/\/[^\s/]+\/\S+$/i.test(a.video)))
  );
}
export function importBatch(raw: string): Activity[] {
  if (raw.length > 500000) throw Error('Arquivo grande demais. Divida a lista.');
  const items = JSON.parse(raw);
  if (!Array.isArray(items) || !within(items.length, 1, 100))
    throw Error('Use uma lista de 1 a 100 atividades.');
  const stamp = Date.now();
  return items.map((item, index) => {
    if (!valid(item)) throw Error(`Revise os campos do item ${index + 1}. Nada foi importado.`);
    const { title, min, max, minutes, category, art, material, steps, tip, video } = item;
    return {
      id: `lote-${stamp}-${index}`,
      title,
      min,
      max,
      minutes,
      category,
      art,
      material,
      steps,
      tip,
      video,
    };
  });
}
