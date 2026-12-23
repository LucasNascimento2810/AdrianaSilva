import { useState } from 'react';
import { View, TextInput, Platform } from 'react-native';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  MessagesSquare,
  History,
  LayoutDashboard,
  Minus,
  Plus,
  Search,
  Shapes,
  Trash2,
  UserRound,
  HandHeart,
  Store,
  Bell,
  Ticket,
} from 'lucide-react-native';
import { ageText, days, fromKey, readable, shift } from './calendar';
import { categories } from './catalog';
import { byAge, routine, type Profile } from './model';
import { Week, type Actions } from './Home';
import { Art, Button, c, Chip, Field, Item, Menu, Note, s, T, Title, Touch } from './ui';

const norm = (str: string) =>
  str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
export function Library({ state, go, today, open, like, saved }: Actions & { saved: boolean }) {
  const [q, setQ] = useState(''),
    [cat, setCat] = useState('Todas');
  const available = byAge(state).filter((a) => !saved || state.likes.includes(a.id));
  const list = available.filter(
    (a) =>
      (cat === 'Todas' || a.category === cat) &&
      norm(a.title + ' ' + a.category + ' ' + a.material).includes(norm(q)),
  );
  return (
    <View style={{ gap: 18 }}>
      <View style={{ gap: 5 }}>
        <Title size={28}>{saved ? 'Favoritas' : 'Atividades'}</Title>
        <Note>
          Para {state.profile.baby} · {ageText(state.profile.age)}
        </Note>
      </View>
      {!!available.length && (
        <>
          <View style={[s.row, s.field, { paddingVertical: 0 }]}>
            <Search size={20} color={c.muted} />
            <TextInput
              accessibilityLabel="Pesquisar"
              placeholder="Buscar uma atividade"
              placeholderTextColor={c.muted}
              value={q}
              onChangeText={setQ}
              style={[s.field, { flex: 1, paddingHorizontal: 0, borderWidth: 0 }]}
            />
          </View>
          <View style={s.chips}>
            {['Todas', ...categories.filter((x) => available.some((a) => a.category === x))].map(
              (x) => (
                <Chip key={x} active={x === cat} title={x} onPress={() => setCat(x)} />
              ),
            )}
          </View>
        </>
      )}
      <View style={s.group}>
        {list.map((a) => (
          <Item
            key={a.id}
            a={a}
            open={() => open(a)}
            liked={state.likes.includes(a.id)}
            like={() => like(a.id)}
            done={state.history.some((h) => h.date === today && h.id === a.id)}
          />
        ))}
      </View>
      {!list.length && (
        <View style={[s.card, { alignItems: 'center' }]}>
          <Art id={8} size={106} />
          <Title size={20}>{available.length ? 'Nenhum resultado' : 'Nada por aqui ainda'}</Title>
          <Note>
            {available.length
              ? 'Tente outro nome ou categoria.'
              : saved
                ? 'Toque no coração para guardar atividades desta fase.'
                : 'Ainda não há atividades para esta idade.'}
          </Note>
          {available.length ? (
            <Button
              title="Limpar busca"
              onPress={() => {
                setQ('');
                setCat('Todas');
              }}
            />
          ) : (
            <Button
              title={saved ? 'Explorar atividades' : 'Ver perfil'}
              onPress={() => go(saved ? 'library' : 'profile')}
            />
          )}
        </View>
      )}
    </View>
  );
}
export function Schedule({
  state,
  today,
  open,
  day,
  setDay,
  go,
}: Actions & { day: string; setDay: (d: string) => void }) {
  const list = routine(state, day),
    done = state.history.filter((h) => h.date === day);
  return (
    <View style={{ gap: 20 }}>
      <Title size={28}>Minha rotina</Title>
      <View style={s.between}>
        <Touch
          label="Semana anterior"
          onPress={() => setDay(shift(day, -7))}
          style={[s.circle, { backgroundColor: c.pale }]}
        >
          <ChevronLeft size={21} color={c.green} />
        </Touch>
        <Touch
          label="Voltar para hoje"
          onPress={() => setDay(today)}
          style={[s.row, { minHeight: 44 }]}
        >
          <CalendarDays size={18} color={c.green} />
          <T weight="Extra" color={c.green}>
            {readable(day)}, {day.slice(0, 4)}
          </T>
        </Touch>
        <Touch
          label="Próxima semana"
          onPress={() => setDay(shift(day, 7))}
          style={[s.circle, { backgroundColor: c.pale }]}
        >
          <ChevronRight size={21} color={c.green} />
        </Touch>
      </View>
      <Week selected={day} today={today} state={state} onSelect={setDay} />
      <View style={{ gap: 4 }}>
        <Title size={21}>
          {day === today ? 'Hoje' : days[fromKey(day).getDay()] + ', ' + readable(day)}
        </Title>
        <Note>
          {list.length} {list.length === 1 ? 'sugestão' : 'sugestões'} ·{' '}
          {list.reduce((sum, a) => sum + a.minutes, 0)} minutos no total
        </Note>
      </View>
      {day !== today && <Button sub title="Ir para hoje" onPress={() => setDay(today)} />}
      <View style={s.group}>
        {list.map((a) => (
          <Item a={a} key={a.id} done={done.some((h) => h.id === a.id)} open={() => open(a, day)} />
        ))}
      </View>
      <Note>
        A rotina usa a idade atual do perfil. Vocês escolhem o que brincar e quando parar.
      </Note>
      <Button title="Foco e lembretes" icon={Bell} onPress={() => go('plan')} />
      <Button title="Ver histórico" icon={History} onPress={() => go('history')} sub />
    </View>
  );
}
export function Records({ state, open, go }: Actions) {
  const all = byAge(state);
  return (
    <View style={{ gap: 18 }}>
      <Title size={28}>Histórico</Title>
      {!state.history.length ? (
        <View style={s.card}>
          <Title size={19}>O primeiro registro de vocês</Title>
          <Note>Depois de brincar, marque uma atividade como feita. Ela vai aparecer aqui.</Note>
          <Button title="Ver rotina" onPress={() => go('schedule')} />
        </View>
      ) : (
        [...state.history]
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((h) => {
            const a = all.find((item) => item.id === h.id);
            return (
              <View style={[s.card, s.row]} key={h.id + h.date}>
                <Art id={h.art} size={51} />
                <View style={{ flex: 1, gap: 3 }}>
                  <T weight="Extra">{h.title}</T>
                  <Note>
                    {readable(h.date)} de {h.date.slice(0, 4)}
                    {h.feeling ? ' · ' + h.feeling : ''}
                  </Note>
                  {!!h.note && <T size={14}>{h.note}</T>}
                </View>
                {a && (
                  <Touch
                    label={'Editar ' + h.title}
                    style={s.circle}
                    onPress={() => open(a, h.date)}
                  >
                    <ChevronRight color={c.green} size={20} />
                  </Touch>
                )}
              </View>
            );
          })
      )}
    </View>
  );
}
export function Age({ value, set }: { value: number; set: (a: number) => void }) {
  return (
    <View style={[s.between, { padding: 8, borderRadius: 18, backgroundColor: c.pale }]}>
      <Touch
        label="Diminuir idade"
        style={[s.circle, { backgroundColor: 'white' }]}
        disabled={value === 0}
        onPress={() => set(value - 1)}
      >
        <Minus size={22} color={c.green} />
      </Touch>
      <T weight="Extra">{ageText(value)}</T>
      <Touch
        label="Aumentar idade"
        disabled={value === 18}
        style={[s.circle, { backgroundColor: 'white' }]}
        onPress={() => set(value + 1)}
      >
        <Plus size={22} color={c.green} />
      </Touch>
    </View>
  );
}
export function EditProfile({
  profile,
  save,
  reset,
}: {
  profile: Profile;
  save: (p: Profile) => void;
  reset: () => void;
}) {
  const [adult, setAdult] = useState(profile.adult),
    [baby, setBaby] = useState(profile.baby),
    [age, setAge] = useState(profile.age),
    [ask, setAsk] = useState(false);
  return (
    <View style={{ gap: 18 }}>
      <Title size={28}>Perfil da família</Title>
      <View style={[s.row, { backgroundColor: c.yellow, borderRadius: 18, padding: 13 }]}>
        <Art id={0} size={54} />
        <T style={{ flex: 1 }} size={14}>
          Use apenas apelidos fictícios. Os dados ficam neste aparelho, sem conta e sem
          sincronização.
        </T>
      </View>
      <Field label="Responsável" value={adult} maxLength={22} onChangeText={setAdult} />
      <Field label="Apelido do bebê" value={baby} maxLength={22} onChangeText={setBaby} />
      <View style={s.group}>
        <T weight="Bold">Idade em meses completos</T>
        <Age value={age} set={setAge} />
        <Note>
          De 0 a 18 meses. A idade é atualizada manualmente e define o que aparece no catálogo.
        </Note>
      </View>
      <Button
        title="Salvar perfil"
        disabled={!adult.trim() || !baby.trim()}
        onPress={() => save({ adult: adult.trim(), baby: baby.trim(), age })}
      />
      {ask && (
        <Note>
          Isso apaga o perfil, o foco, os favoritos, as opiniões e os registros de teste deste
          aparelho. O conteúdo editorial é mantido. Eventos importados devem ser apagados na agenda.
        </Note>
      )}
      <Button
        sub
        icon={Trash2}
        title={ask ? 'Confirmar limpeza' : 'Limpar dados da família'}
        onPress={() => (ask ? reset() : setAsk(true))}
      />
      {ask && <Button sub title="Cancelar" onPress={() => setAsk(false)} />}
    </View>
  );
}
export function More({ go, state }: Actions) {
  return (
    <View style={{ gap: 18 }}>
      <Title size={28}>Mais</Title>
      <View style={s.card}>
        <Menu
          icon={UserRound}
          title="Perfil da família"
          sub={`${state.profile.baby} · ${ageText(state.profile.age)}`}
          action={() => go('profile')}
          tint={c.peach}
        />
        <Menu
          icon={History}
          title="Histórico"
          sub="Reveja suas brincadeiras"
          action={() => go('history')}
        />
        <Menu icon={Bell} title="Foco e lembretes" action={() => go('plan')} tint={c.yellow} />
        <Menu
          icon={CircleHelp}
          title="Ajuda com Débora"
          sub="Orientação educativa por idade"
          action={() => go('help')}
          tint={c.lavender}
        />
        <Menu
          icon={Shapes}
          title="Brinquedos por idade"
          action={() => go('toys')}
          tint={c.yellow}
        />
        <Menu
          icon={Store}
          title="Parceiros e patrocínios"
          action={() => go('partners')}
          tint={c.blue}
        />
        <Menu
          icon={HandHeart}
          title="Consultoria com Adriana"
          action={() => go('consult')}
          tint={c.peach}
        />
      </View>
      <View style={s.card}>
        <Menu
          icon={Ticket}
          title="Acesso e assinatura"
          sub="Teste sem cobrança"
          action={() => go('pilot')}
        />
        <Menu
          icon={MessagesSquare}
          title="Avaliar o aplicativo"
          action={() => go('feedback')}
          tint={c.lavender}
        />
      </View>
      {Platform.OS === 'web' && (
        <View style={s.card}>
          <Menu
            icon={LayoutDashboard}
            title="Painel profissional"
            sub="Ambiente de teste local"
            action={() => go('admin')}
          />
        </View>
      )}
      <Note>
        Mooo Babys · Versão de demonstração. Sem cobranças e sem coleta de dados reais. Os exemplos
        não substituem uma avaliação profissional.
      </Note>
    </View>
  );
}
