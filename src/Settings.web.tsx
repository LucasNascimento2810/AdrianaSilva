import { useState } from 'react';
import { View } from 'react-native';
import { Age } from './Family';
import { exampleGuide } from './Help';
import { type AdminProps, type Referral, type LinkKind, validLink } from './model';
import { Art, Button, c, Chip, Field, Note, s, T, Title, Touch } from './ui';

const kinds: LinkKind[] = ['Brinquedo', 'Afiliado', 'Indicação', 'Patrocínio'];
const blank: Referral = {
  id: '',
  name: '',
  description: '',
  url: '',
  kind: 'Brinquedo',
  min: 0,
  max: 18,
  art: 6,
};
export function Links({ state, update, notify }: AdminProps) {
  const [item, set] = useState(blank),
    [min, low] = useState('0'),
    [max, high] = useState('18');
  const [consult, edit] = useState(state.consultation || { url: '', benefit: '' });
  const items = state.referrals || [],
    isToy = kinds.slice(0, 2).includes(item.kind);
  const correct =
    !!item.name.trim() &&
    !!item.description.trim() &&
    validLink(item.url) &&
    (!isToy || ([min, max].every((n) => /^\d{1,2}$/.test(n)) && +min <= +max && +max <= 18));
  function draft(i: Referral) {
    set(i);
    low(String(i.min));
    high(String(i.max));
  }
  function save() {
    const next = {
      ...item,
      id: item.id || String(Date.now()),
      min: isToy ? +min : 0,
      max: isToy ? +max : 18,
    };
    update({ ...state, referrals: [next, ...items.filter((i) => i.id !== item.id)] });
    draft(blank);
    notify('Link salvo no teste');
  }
  return (
    <View style={s.group}>
      <View style={s.card}>
        <Title size={21}>Vitrine e parceiros</Title>
        {items.map((i) => (
          <View key={i.id} style={s.between}>
            <View style={{ flex: 1 }}>
              <T weight="Bold">{i.name}</T>
              <Note>{i.kind}</Note>
            </View>
            <Chip title="Editar" active={item.id === i.id} onPress={() => draft(i)} />
          </View>
        ))}
        <View style={s.chips}>
          {kinds.map((kind) => (
            <Chip
              key={kind}
              title={kind}
              active={kind === item.kind}
              onPress={() => set({ ...item, kind })}
            />
          ))}
        </View>
        <Field
          label="Nome da indicação"
          value={item.name}
          maxLength={65}
          onChangeText={(name) => set({ ...item, name })}
        />
        <Field
          label="Descrição"
          value={item.description}
          multiline
          maxLength={280}
          onChangeText={(description) => set({ ...item, description })}
        />
        <Field
          label="Link direto HTTPS"
          value={item.url}
          placeholder="https://"
          onChangeText={(url) => set({ ...item, url: url.trim() })}
        />
        {isToy && (
          <>
            <View style={s.row}>
              <View style={{ flex: 1 }}>
                <Field label="De (meses)" maxLength={2} value={min} onChangeText={low} />
              </View>
              <View style={{ flex: 1 }}>
                <Field label="Até (meses)" maxLength={2} value={max} onChangeText={high} />
              </View>
            </View>
            <View style={s.chips}>
              {[0, 1, 2, 4, 5, 6, 7, 8].map((art) => (
                <Touch
                  key={art}
                  label={'Arte ' + art}
                  onPress={() => set({ ...item, art })}
                  style={{
                    padding: 4,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: item.art === art ? c.green : c.line,
                  }}
                >
                  <Art id={art} size={40} />
                </Touch>
              ))}
            </View>
          </>
        )}
        <Note>
          Escolha “Afiliado” se houver comissão e “Patrocínio” para anúncios pagos. Não inclua dados
          pessoais nos links.
        </Note>
        <Button title="Salvar indicação" disabled={!correct} onPress={save} />
        {!!item.id && (
          <>
            <Button title="Cancelar edição" sub onPress={() => draft(blank)} />
            <Button
              title="Remover da vitrine"
              sub
              onPress={() => {
                update({ ...state, referrals: items.filter((i) => i.id !== item.id) });
                draft(blank);
                notify('Indicação removida');
              }}
            />
          </>
        )}
      </View>
      <View style={s.card}>
        <Title size={21}>Consultoria com Adriana</Title>
        <Field
          label="Link de agendamento HTTPS"
          value={consult.url}
          onChangeText={(url) => edit({ ...consult, url: url.trim() })}
        />
        <Field
          label="Benefício da primeira consulta"
          value={consult.benefit}
          maxLength={240}
          multiline
          onChangeText={(benefit) => edit({ ...consult, benefit })}
        />
        <Note>Deixe os campos em branco enquanto não houver condições aprovadas.</Note>
        <Button
          title="Salvar consultoria"
          disabled={!!consult.url && !validLink(consult.url)}
          onPress={() => {
            update({ ...state, consultation: consult });
            notify('Consultoria atualizada');
          }}
        />
      </View>
    </View>
  );
}
export function GuideEditor({ state, update, notify }: AdminProps) {
  const [age, change] = useState(state.profile.age);
  const current = (n: number) => state.guidance?.[n] || exampleGuide(n);
  const [guide, edit] = useState(() => current(age));
  return (
    <View style={s.card}>
      <Title size={20}>Débora · orientação por idade</Title>
      <Note>
        Use perguntas de observação e orientações educativas. Não classifique o desenvolvimento nem
        atribua diagnósticos. Salve antes de mudar de mês.
      </Note>
      <Age
        value={age}
        set={(n) => {
          change(n);
          edit(current(n));
        }}
      />
      <Field
        label="Pergunta de observação"
        multiline
        value={guide.question}
        maxLength={260}
        onChangeText={(question) => edit({ ...guide, question })}
      />
      <Field
        label="Se já observou"
        multiline
        value={guide.yes}
        maxLength={400}
        onChangeText={(yes) => edit({ ...guide, yes })}
      />
      <Field
        label="Se ainda não observou ou não sabe"
        multiline
        value={guide.other}
        maxLength={400}
        onChangeText={(other) => edit({ ...guide, other })}
      />
      <Button
        title="Salvar orientação no teste"
        disabled={Object.values(guide).some((t) => !t.trim())}
        onPress={() => {
          update({ ...state, guidance: { ...state.guidance, [age]: guide } });
          notify('Orientação atualizada');
        }}
      />
    </View>
  );
}
