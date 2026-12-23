import { useState } from 'react';
import { Platform, View } from 'react-native';
import { Bell, Check, CalendarPlus } from 'lucide-react-native';
import { readable, shift } from './calendar';
import { type AdminProps, byAge } from './model';
import { setReminder } from './notify';
import { Art, Button, c, Field, Note, s, T, Title, Touch } from './ui';

export function Plan({ state, update, notify, today }: { today: string } & AdminProps) {
  const { age } = state.profile,
    focus = state.focus;
  const active =
    focus && focus.age === age && today <= shift(focus.start, 1) && today >= focus.start;
  const [ids, select] = useState(
    active ? focus.ids.filter((id) => byAge(state).some((a) => a.id === id)) : [],
  );
  const [time, change] = useState(state.reminder || '09:00'),
    [busy, wait] = useState(false),
    [error, warn] = useState('');
  const web = Platform.OS === 'web';
  async function remind(t?: string) {
    wait(true);
    warn('');
    try {
      await setReminder(t);
      update({ ...state, reminder: t });
      notify(
        !t ? 'Horário removido' : web ? 'Importe o arquivo na sua agenda' : 'Lembrete agendado',
      );
    } catch (e) {
      warn(e instanceof Error ? e.message : 'Não foi possível agendar o lembrete.');
    } finally {
      wait(false);
    }
  }
  return (
    <View style={{ gap: 20 }}>
      <Title size={27}>Organizar a rotina</Title>
      <View style={s.card}>
        <Title size={20}>Lembrete diário</Title>
        <Note>
          {web
            ? 'Baixe o evento e importe na sua agenda para receber o aviso diário. Para alterar ou excluir um evento importado, use a própria agenda.'
            : 'Um aviso local por dia, sem enviar dados. O horário pode variar com as configurações do aparelho.'}
        </Note>
        <Field
          label="Horário (HH:MM)"
          placeholder="09:00"
          maxLength={5}
          value={time}
          onChangeText={change}
        />
        <Button
          title={web ? 'Baixar lembrete (.ics)' : 'Salvar lembrete'}
          icon={web ? CalendarPlus : Bell}
          disabled={busy || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)}
          onPress={() => remind(time)}
        />
        {!!error && <T color="#9E3B32">{error}</T>}
        {state.reminder && !web && (
          <Button
            sub
            title={`Cancelar aviso das ${state.reminder}`}
            onPress={() => remind()}
            disabled={busy}
          />
        )}
      </View>
      <View style={s.card}>
        <Title size={20}>Foco por dois dias</Title>
        <Note>
          Escolha uma ou duas brincadeiras para hoje e amanhã. Depois, a rotina semanal volta
          sozinha.
        </Note>
        {active && (
          <T weight="Extra" color={c.green}>
            Ativo até {readable(shift(focus.start, 1))}
          </T>
        )}
        {byAge(state).map((a) => {
          const on = ids.includes(a.id);
          return (
            <Touch
              key={a.id}
              label={a.title}
              selected={on}
              disabled={!on && ids.length === 2}
              onPress={() => select(on ? ids.filter((x) => x !== a.id) : [...ids, a.id])}
              style={[
                s.row,
                { backgroundColor: on ? c.pale : c.page, padding: 10, borderRadius: 14 },
              ]}
            >
              <Art id={a.art} size={40} />
              <T style={{ flex: 1 }} weight="Bold">
                {a.title}
              </T>
              {on && <Check color={c.green} size={20} />}
            </Touch>
          );
        })}
        <Button
          title="Aplicar por dois dias"
          disabled={!ids.length || busy}
          onPress={() => {
            update({ ...state, focus: { start: today, age, ids } });
            notify('Foco aplicado à rotina');
          }}
        />
        {active && (
          <Button
            title="Retomar rotina semanal"
            sub
            disabled={busy}
            onPress={() => {
              select([]);
              update({ ...state, focus: undefined });
              notify('Rotina semanal restaurada');
            }}
          />
        )}
      </View>
    </View>
  );
}
