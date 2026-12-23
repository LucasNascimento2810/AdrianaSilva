import { Image, View, useWindowDimensions } from 'react-native';
import {
  ArrowRight,
  Clock3,
  ChevronRight,
  ChevronDown,
  CircleHelp,
  Sparkles,
  Check,
} from 'lucide-react-native';
import type { Activity } from './catalog';
import { ageText, days, fromKey, week } from './calendar';
import { routine, type State } from './model';
import { Art, c, Item, Note, s, T, Title, Touch } from './ui';

export type Page =
  | 'home'
  | 'library'
  | 'schedule'
  | 'saved'
  | 'more'
  | 'profile'
  | 'help'
  | 'history'
  | 'toys'
  | 'admin'
  | 'partners'
  | 'consult'
  | 'plan'
  | 'feedback'
  | 'pilot';
export type Actions = {
  state: State;
  today: string;
  go: (page: Page) => void;
  open: (a: Activity, date?: string) => void;
  like: (id: string) => void;
};
export function Week({
  selected,
  today,
  state,
  onSelect,
}: {
  selected: string;
  today: string;
  state: State;
  onSelect: (key: string) => void;
}) {
  return (
    <View style={[s.between, { gap: 2 }]}>
      {week(selected).map((key) => {
        const day = fromKey(key),
          active = selected === key,
          has = state.history.some((h) => h.date === key);
        return (
          <Touch
            key={key}
            label={`${days[day.getDay()]}, dia ${day.getDate()}${today === key ? ', hoje' : ''}`}
            selected={active}
            onPress={() => onSelect(key)}
            style={{
              flex: 1,
              maxWidth: 62,
              minHeight: 69,
              borderRadius: 21,
              paddingTop: 8,
              gap: 2,
              alignItems: 'center',
              backgroundColor: active ? c.green : key === today ? c.pale : 'transparent',
            }}
          >
            <T size={12} weight="Bold" color={active ? '#FFFFFF' : c.muted}>
              {days[day.getDay()]}
            </T>
            <T size={17} weight="Extra" color={active ? 'white' : c.ink}>
              {day.getDate()}
            </T>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 3,
                backgroundColor: has
                  ? active
                    ? 'white'
                    : c.green
                  : key === today
                    ? c.gold
                    : 'transparent',
              }}
            />
          </Touch>
        );
      })}
    </View>
  );
}
export function Home({
  state,
  today,
  go,
  open,
  like,
  showDay,
}: Actions & { showDay: (day: string) => void }) {
  const { adult, baby, age } = state.profile,
    plan = routine(state, today),
    [main, ...rest] = plan;
  const done = (a: Activity) => state.history.some((h) => h.id === a.id && h.date === today);
  const { width, height } = useWindowDimensions();
  const w = (width >= 660 && height > 660 ? 456 : Math.min(550, width)) - (width < 360 ? 30 : 40),
    small = w < 335;
  const babyArt = main?.art === 9;
  const count = plan.filter(done).length;
  return (
    <View style={{ gap: 20 }}>
      <View style={s.between}>
        <View style={[s.row, { gap: 4 }]}>
          <Image
            source={require('../assets/mooo.png')}
            style={{ width: 39, height: 39, borderRadius: 14 }}
          />
          <T size={22} weight="Black" color={c.green}>
            Mooo{' '}
            <T size={22} weight="Black" color="#D57455">
              Babys
            </T>
          </T>
        </View>
        <Touch label="Editar perfil" onPress={() => go('profile')} style={[s.row, { gap: 5 }]}>
          <View style={[s.circle, { backgroundColor: c.yellow }]}>
            <Art id={0} size={38} />
          </View>
          <ChevronDown size={16} color={c.ink} />
        </Touch>
      </View>
      <View style={{ gap: 3 }}>
        <View style={[s.row, { gap: 7 }]}>
          <T size={30} weight="Extra" style={{ flexShrink: 1 }}>
            Olá, {adult}!
          </T>
          <Art id={3} size={36} />
        </View>
        <T size={16} color={c.muted}>
          Rotina de{' '}
          <T weight="Extra" color={c.green}>
            {baby}
          </T>{' '}
          · {ageText(age)}
        </T>
      </View>
      <Week selected={today} today={today} state={state} onSelect={showDay} />
      {main ? (
        <View
          style={{
            backgroundColor: '#DDEFE3',
            borderRadius: 28,
            overflow: 'hidden',
            padding: small ? 16 : 21,
            minHeight: 212,
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              right: babyArt ? -2 : w * 0.02,
              bottom: babyArt ? -w * 0.045 : 15,
            }}
          >
            <Art
              id={main.art}
              size={babyArt ? Math.min(225, w * 0.535) : Math.min(170, w * 0.44)}
            />
          </View>
          <View style={[s.row, { gap: 6 }]}>
            {done(main) ? (
              <Check size={16} color={c.green} />
            ) : (
              <Sparkles size={16} color={c.green} />
            )}
            <T size={13} weight="Extra" color={c.green}>
              {done(main) ? 'Atividade concluída' : 'Destaque de hoje'}
            </T>
          </View>
          <View style={{ width: '47%', gap: 7 }}>
            <T weight="Black" size={small ? 23 : 27}>
              {main.title}
            </T>
            <View style={[s.row, { gap: 5, flexWrap: 'wrap' }]}>
              <Clock3 size={14} color={c.ink} />
              <T size={13} weight="Bold">
                {main.minutes} min
              </T>
              {!small && (
                <T size={13} weight="Bold">
                  · {main.category}
                </T>
              )}
            </View>
          </View>
          <Touch
            label="Abrir destaque"
            onPress={() => open(main)}
            style={[
              s.row,
              {
                paddingVertical: 12,
                paddingHorizontal: 16,
                alignSelf: 'flex-start',
                backgroundColor: c.green,
                borderRadius: 24,
              },
            ]}
          >
            <T size={15} color="white" weight="Extra">
              {done(main) ? 'Revisar' : 'Começar'}
            </T>
            <ArrowRight size={18} color="white" />
          </Touch>
        </View>
      ) : (
        <Note>Sem atividades para esta fase.</Note>
      )}
      <View style={{ gap: 12 }}>
        <View style={s.between}>
          <Title size={21}>Rotina de hoje</Title>
          <Touch label="Ver rotina" onPress={() => showDay(today)} style={s.row}>
            <T size={14} color={c.green} weight="Extra">
              {count} de {plan.length}
              {plan.length === 1 ? ' feita' : ' feitas'}
            </T>
            <ChevronRight size={16} color={c.green} />
          </Touch>
        </View>
        <View style={[s.row, { gap: 6 }]}>
          {plan.map((a) => (
            <View
              key={a.id}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 6,
                backgroundColor: done(a) ? c.green : '#E5EBE2',
              }}
            />
          ))}
        </View>
        {rest.map((a) => (
          <Item
            key={a.id}
            a={a}
            open={() => open(a)}
            done={done(a)}
            like={() => like(a.id)}
            liked={state.likes.includes(a.id)}
          />
        ))}
        <Touch
          label="Ver todas as atividades"
          onPress={() => go('library')}
          style={[s.row, { justifyContent: 'center', minHeight: 44 }]}
        >
          <T color={c.green} weight="Extra" size={15}>
            Ver todas as atividades
          </T>
          <ArrowRight size={17} color={c.green} />
        </Touch>
      </View>
      <Touch
        label="Ajuda com Débora"
        onPress={() => go('help')}
        style={[s.row, { padding: 16, backgroundColor: c.lavender, borderRadius: 20 }]}
      >
        <CircleHelp size={25} color={c.ink} />
        <View style={{ flex: 1 }}>
          <T weight="Extra">Ajuda com Débora</T>
          <Note>Orientações para esta fase</Note>
        </View>
        <ChevronRight size={18} color={c.ink} />
      </Touch>
      <Note>Demonstração local · Perfil fictício e conteúdo em revisão.</Note>
    </View>
  );
}
