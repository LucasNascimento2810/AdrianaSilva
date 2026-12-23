import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { Check, Clock3, Pause, Play, RotateCcw, ShieldCheck, Trash2 } from 'lucide-react-native';
import { readable, two } from './calendar';
import { type Activity } from './catalog';
import type { Entry } from './model';
import { LocalMedia } from './Media';
import { Art, backgrounds, Button, c, Chip, Field, Like, Note, s, T, Title, Touch } from './ui';

function Clip({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri);
  return (
    <VideoView
      player={player}
      nativeControls
      style={{ width: '100%', aspectRatio: 16 / 9, backgroundColor: c.ink, borderRadius: 16 }}
    />
  );
}
function Timer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState(minutes * 60),
    [end, setEnd] = useState<number | null>(null);
  useEffect(() => {
    if (end === null) return;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(seconds);
      if (!seconds) setEnd(null);
    };
    const timer = setInterval(tick, 250);
    return () => clearInterval(timer);
  }, [end]);
  return (
    <View style={[s.card, { backgroundColor: c.pale, borderWidth: 0 }]}>
      <View style={s.between}>
        <View style={s.row}>
          <Clock3 color={c.green} size={18} />
          <T weight="Extra">{left ? 'Tempo sugerido' : 'Tempo encerrado'}</T>
        </View>
        <T size={25} weight="Black" color={c.green}>
          {two(Math.floor(left / 60))}:{two(left % 60)}
        </T>
      </View>
      <View style={s.row}>
        <View style={{ flex: 1 }}>
          <Button
            title={end ? 'Pausar' : left === minutes * 60 ? 'Iniciar tempo' : 'Continuar'}
            icon={end ? Pause : Play}
            disabled={!left}
            onPress={() => setEnd(end ? null : Date.now() + left * 1000)}
          />
        </View>
        <Touch
          label="Reiniciar tempo"
          style={[s.circle, { backgroundColor: 'white' }]}
          onPress={() => {
            setEnd(null);
            setLeft(minutes * 60);
          }}
        >
          <RotateCcw color={c.green} size={20} />
        </Touch>
      </View>
    </View>
  );
}
type Props = {
  a: Activity;
  date: string;
  today: string;
  entry?: Entry;
  liked: boolean;
  like: () => void;
  save: (mood: string, note: string) => void;
  remove: () => void;
};
export function Detail({ a, date, today, entry, liked, like, save, remove }: Props) {
  const [mood, setMood] = useState(entry?.feeling ?? ''),
    [confirm, setConfirm] = useState(false);
  const [note, setNote] = useState(entry?.note ?? '');
  return (
    <View style={{ gap: 20 }}>
      <View
        style={{
          backgroundColor: backgrounds[a.art],
          borderRadius: 26,
          padding: 12,
          alignItems: 'center',
        }}
      >
        <Art id={a.art} size={178} />
        <View
          style={{
            position: 'absolute',
            right: 14,
            top: 14,
            borderRadius: 24,
            backgroundColor: 'white',
          }}
        >
          <Like action={like} on={liked} />
        </View>
      </View>
      <View style={{ gap: 6 }}>
        <T size={14} color={c.green} weight="Extra">
          {a.category} · {a.minutes} min · {a.min} a {a.max} meses
        </T>
        <Title size={28}>{a.title}</Title>
      </View>
      <View
        style={[
          s.row,
          { backgroundColor: c.yellow, padding: 14, borderRadius: 16, alignItems: 'flex-start' },
        ]}
      >
        <ShieldCheck color={c.ink} size={21} />
        <T size={14} style={{ flex: 1 }}>
          Exemplo em revisão. Mantenha o bebê acordado e sob supervisão constante. Pare se houver
          desconforto.
        </T>
      </View>
      <View style={{ gap: 7 }}>
        <Title size={20}>O que separar</Title>
        <T>{a.material}</T>
      </View>
      <LocalMedia a={a} />
      {a.video && <Clip uri={a.video} />}
      <View style={s.group}>
        <Title size={20}>Como brincar</Title>
        {a.steps.map((step, i) => (
          <View key={i} style={[s.row, { alignItems: 'flex-start', gap: 12 }]}>
            <View style={[s.circle, { width: 28, height: 28, backgroundColor: c.peach }]}>
              <T weight="Extra" size={14}>
                {i + 1}
              </T>
            </View>
            <T style={{ flex: 1 }}>{step}</T>
          </View>
        ))}
      </View>
      <View style={[s.card, { backgroundColor: c.lavender, borderWidth: 0, gap: 5 }]}>
        <T weight="Extra">Uma dica</T>
        <T size={15}>{a.tip}</T>
      </View>
      {date > today ? (
        <Note>Planejada para {readable(date)}. O registro será liberado a partir desse dia.</Note>
      ) : (
        <>
          <Timer minutes={a.minutes} />
          <View style={s.group}>
            <Title size={20}>{entry ? 'Atividade registrada' : 'Como foi a brincadeira?'}</Title>
            <Note>
              {date === today ? 'Hoje, ' : ''}
              {readable(date)} · A reação é opcional.
            </Note>
            <View style={s.chips}>
              {['Curtiu', 'Só observou', 'Quis parar'].map((m) => (
                <Chip
                  key={m}
                  active={mood === m}
                  title={m}
                  onPress={() => setMood(mood === m ? '' : m)}
                />
              ))}
            </View>
            <Field
              label="Observações (opcional)"
              value={note}
              onChangeText={setNote}
              multiline
              maxLength={320}
              placeholder="Como foi? Use apenas exemplos fictícios."
            />
            <Button
              title={entry ? 'Atualizar registro' : 'Marcar como feita'}
              icon={Check}
              onPress={() => save(mood, note)}
            />
            {entry && (
              <Button
                sub
                title={confirm ? 'Confirmar exclusão' : 'Excluir registro'}
                icon={Trash2}
                onPress={() => (confirm ? remove() : setConfirm(true))}
              />
            )}
            {confirm && <Button sub title="Cancelar" onPress={() => setConfirm(false)} />}
          </View>
        </>
      )}
    </View>
  );
}
