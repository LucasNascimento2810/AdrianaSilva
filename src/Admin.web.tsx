import { useState } from 'react';
import { View } from 'react-native';
import { Check, FilePlus2, Pencil, Upload } from 'lucide-react-native';
import { days } from './calendar';
import { Age } from './Family';
import { type Activity, categories, examples } from './catalog';
import { byAge, catalog, importBatch, valid, type AdminProps } from './model';
import { Art, Button, c, Chip, Field, Note, s, T, Title, Touch } from './ui';

import { GuideEditor, Links } from './Settings.web';
import { MediaInput } from './Media.web';
const modes = ['Conteúdo', 'Programação', 'Importar', 'Links', 'Débora', 'Opiniões'] as const;
function Editor({
  initial,
  commit,
  close,
  error,
}: {
  initial: Activity;
  commit: (a: Activity, publish: boolean) => void;
  close: () => void;
  error: string;
}) {
  const [data, change] = useState(initial),
    [steps, setSteps] = useState(initial.steps.join('\n'));
  const [min, setMin] = useState(String(initial.min)),
    [max, setMax] = useState(String(initial.max)),
    [minutes, setMinutes] = useState(String(initial.minutes));
  const next = {
    ...data,
    title: data.title.trim(),
    min: Number(min),
    max: Number(max),
    minutes: Number(minutes),
    steps: steps
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean),
  };
  const ok = [min, max, minutes].every((x) => /^\d+$/.test(x)) && valid(next);
  return (
    <View style={{ gap: 15 }}>
      <Title>Editar atividade</Title>
      <Field
        label="Título"
        value={data.title}
        onChangeText={(title) => change({ ...data, title })}
        maxLength={60}
      />
      <View style={s.chips}>
        {categories.map((category) => (
          <Chip
            key={category}
            title={category}
            active={category === data.category}
            onPress={() => change({ ...data, category })}
          />
        ))}
      </View>
      <View style={s.row}>
        <View style={{ flex: 1 }}>
          <Field
            label="De (meses)"
            value={min}
            keyboardType="number-pad"
            maxLength={2}
            onChangeText={setMin}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Field
            label="Até (meses)"
            value={max}
            keyboardType="number-pad"
            maxLength={2}
            onChangeText={setMax}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Field
            label="Minutos"
            value={minutes}
            keyboardType="number-pad"
            maxLength={2}
            onChangeText={setMinutes}
          />
        </View>
      </View>
      <T weight="Bold">Ilustração</T>
      <View style={s.chips}>
        {Array.from({ length: 10 }, (_, art) => (
          <Touch
            selected={data.art === art}
            label={`Ilustração ${art + 1}`}
            key={art}
            style={{
              padding: 5,
              borderRadius: 16,
              borderWidth: 2,
              borderColor: data.art === art ? c.green : c.line,
            }}
            onPress={() => change({ ...data, art })}
          >
            <Art id={art} size={48} />
          </Touch>
        ))}
      </View>
      <Field
        label="Materiais"
        value={data.material}
        maxLength={240}
        onChangeText={(material) => change({ ...data, material })}
      />
      <Field
        label="Passos · um por linha"
        multiline
        style={{ minHeight: 150 }}
        value={steps}
        onChangeText={setSteps}
      />
      <Field
        label="Dica"
        multiline
        value={data.tip}
        maxLength={240}
        onChangeText={(tip) => change({ ...data, tip })}
      />
      <MediaInput a={data} change={change} />
      {!data.localVideo && (
        <Field
          label="Vídeo autorizado · link HTTPS direto, opcional"
          value={data.video || ''}
          maxLength={1024}
          autoCapitalize="none"
          onChangeText={(video) => change({ ...data, video: video.trim() })}
        />
      )}
      {!ok && (
        <Note>
          Preencha os campos. Use idades de 0 a 18 meses, duração de 1 a 30 minutos e de 1 a 8
          passos de até 240 caracteres cada.
        </Note>
      )}
      {!!error && <T color="#952D25">{error}</T>}
      <Button title="Salvar rascunho" sub disabled={!ok} onPress={() => commit(next, false)} />
      <Button
        title="Publicar no teste local"
        icon={Check}
        disabled={!ok}
        onPress={() => commit(next, true)}
      />
      <Button sub title="Cancelar edição" onPress={close} />
    </View>
  );
}
export function Admin({ state, update, notify }: AdminProps) {
  const [mode, setMode] = useState<(typeof modes)[number]>('Conteúdo');
  const [editing, edit] = useState<Activity | null>(null),
    [raw, setRaw] = useState(''),
    [error, warn] = useState('');
  const [age, setAge] = useState(state.profile.age),
    [day, setDay] = useState(new Date().getDay());
  const slot = `${age}:${day}`,
    available = byAge(state, age);
  const selection = (state.schedules[slot] || []).filter((id) =>
    available.some((a) => a.id === id),
  );
  function schedule(ids: string[]) {
    update({ ...state, schedules: { ...state.schedules, [slot]: ids } });
  }
  const content = catalog(state),
    drafts = state.drafts;
  function commit(a: Activity, publish: boolean) {
    const remaining = drafts.filter((x) => x.id !== a.id);
    if (publish) {
      const next = {
        ...state,
        drafts: remaining,
        published: [a, ...state.published.filter((x) => x.id !== a.id)],
      };
      if (Array.from({ length: 19 }, (_, age) => byAge(next, age)).some((list) => !list.length)) {
        warn('O catálogo precisa ter pelo menos uma atividade em cada idade.');
        return;
      }
      update(next);
    } else update({ ...state, drafts: [a, ...remaining] });
    edit(null);
    warn('');
    notify(publish ? 'Publicado nesta demonstração' : 'Rascunho salvo');
  }
  function batch() {
    try {
      const items = importBatch(raw);
      update({ ...state, drafts: [...items, ...drafts] });
      setRaw('');
      setMode('Conteúdo');
      warn('');
      notify(`${items.length} rascunho(s) importado(s)`);
    } catch (e) {
      warn(
        e instanceof SyntaxError
          ? 'JSON inválido. Confira as aspas, colchetes e vírgulas.'
          : (e as Error).message,
      );
    }
  }
  function row(a: Activity) {
    return (
      <Touch
        key={a.id}
        label={'Editar ' + a.title}
        onPress={() => {
          edit(a);
          warn('');
        }}
        style={[s.row, { paddingVertical: 10, borderTopWidth: 1, borderColor: c.line }]}
      >
        <Art id={a.art} size={50} />
        <View style={{ flex: 1 }}>
          <T weight="Extra">{a.title}</T>
          <Note>
            {a.min} a {a.max} meses · {a.minutes} min · {a.category}
          </Note>
        </View>
        <Pencil size={19} color={c.green} />
      </Touch>
    );
  }
  if (editing)
    return (
      <Editor
        key={editing.id}
        initial={editing}
        commit={commit}
        error={error}
        close={() => {
          edit(null);
          warn('');
        }}
      />
    );
  return (
    <View style={{ gap: 18 }}>
      <Title size={27}>Painel profissional</Title>
      <Note>
        Laboratório local, sem autenticação. Use dados fictícios. Publicar aqui atualiza apenas o
        catálogo deste navegador.
      </Note>
      <View style={s.chips}>
        {modes.map((m) => (
          <Chip
            key={m}
            title={m}
            active={m === mode}
            onPress={() => {
              setMode(m);
              warn('');
            }}
          />
        ))}
      </View>
      {mode === 'Links' ? (
        <Links {...{ state, update, notify }} />
      ) : mode === 'Débora' ? (
        <GuideEditor {...{ state, update, notify }} />
      ) : mode === 'Opiniões' ? (
        <View style={s.card}>
          <Title size={20}>Opiniões neste navegador</Title>
          <Note>
            Piloto planejado: 10 a 15 participantes. Estes registros de teste não representam
            famílias distintas.
          </Note>
          {!state.feedback?.length && <T>Nenhuma opinião registrada ainda.</T>}
          {state.feedback?.map((f, index) => (
            <View key={index} style={s.card}>
              <T weight="Extra">Foi fácil escolher? {f.rating}</T>
              {!!f.comment && <T>{f.comment}</T>}
            </View>
          ))}
        </View>
      ) : mode === 'Conteúdo' ? (
        <>
          <Button
            title="Nova atividade"
            icon={FilePlus2}
            onPress={() =>
              edit({
                id: 'local-' + Date.now(),
                title: '',
                min: 0,
                max: 3,
                minutes: 3,
                art: 0,
                category: 'Vínculo',
                material: '',
                steps: [],
                tip: '',
              })
            }
          />
          {!!drafts.length && (
            <View style={s.card}>
              <Title size={20}>Em revisão · {drafts.length}</Title>
              {drafts.map(row)}
            </View>
          )}
          <View style={s.card}>
            <Title size={20}>No catálogo · {content.length}</Title>
            {content.map((a) => row(drafts.find((x) => x.id === a.id) ?? a))}
          </View>
        </>
      ) : mode === 'Programação' ? (
        <View style={s.card}>
          <Title size={21}>Rotina semanal por idade</Title>
          <Age value={age} set={setAge} />
          <View style={s.chips}>
            {days.map((d, i) => (
              <Chip key={d} title={d} active={i === day} onPress={() => setDay(i)} />
            ))}
          </View>
          <Note>
            Escolha até 3 atividades na ordem de exibição. A primeira é o destaque. A seleção é
            salva ao tocar e se repete neste dia da semana. Sem seleção, a rotina é automática.
          </Note>
          {available.map((a) => {
            const n = selection.indexOf(a.id);
            return (
              <Touch
                label={a.title}
                key={a.id}
                selected={n >= 0}
                disabled={n < 0 && selection.length === 3}
                style={[
                  s.row,
                  { borderRadius: 14, padding: 10, backgroundColor: n >= 0 ? c.pale : c.page },
                ]}
                onPress={() =>
                  schedule(n >= 0 ? selection.filter((id) => id !== a.id) : [...selection, a.id])
                }
              >
                <Art id={a.art} size={46} />
                <T style={{ flex: 1 }} weight="Bold">
                  {a.title}
                </T>
                <T weight="Extra" color={c.green}>
                  {n >= 0 ? `${n + 1}º` : '+'}
                </T>
              </Touch>
            );
          })}
          <Button title="Usar rotina automática" sub onPress={() => schedule([])} />
        </View>
      ) : (
        <View style={s.card}>
          <Title size={21}>Importar em lote</Title>
          <Note>
            Cole uma lista JSON de até 100 atividades. Se um item for inválido, nenhum será
            adicionado. Todos entram como rascunhos.
          </Note>
          <Button
            sub
            title="Carregar modelo"
            onPress={() =>
              setRaw(
                JSON.stringify(
                  [{ ...examples[0], id: undefined, title: 'Minha brincadeira' }],
                  null,
                  2,
                ),
              )
            }
          />
          <Field
            label="Lista JSON"
            value={raw}
            onChangeText={setRaw}
            multiline
            style={{ minHeight: 260 }}
          />
          {!!error && <T color="#952D25">{error}</T>}
          <Button icon={Upload} title="Importar rascunhos" disabled={!raw.trim()} onPress={batch} />
        </View>
      )}
    </View>
  );
}
