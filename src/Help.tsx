import { useState } from 'react';
import { View } from 'react-native';
import { ArrowRight, RotateCcw } from 'lucide-react-native';
import { ageText } from './calendar';
import { byAge } from './model';
import { ReferralCard } from './Community';
import type { Actions } from './Home';
import { Art, backgrounds, Button, c, Item, Note, s, T, Title } from './ui';

const toys: [number, number, number, string, string][] = [
  [0, 18, 5, 'Livro de figuras', 'Imagens grandes, páginas resistentes e cantos arredondados.'],
  [3, 11, 1, 'Chocalho suave', 'Leve, de peça única, sem partes soltas.'],
  [5, 18, 6, 'Bola de tecido', 'Grande e macia, com costura reforçada.'],
  [6, 18, 2, 'Blocos macios', 'Grandes, laváveis e sem partes removíveis.'],
  [9, 18, 4, 'Argolas de encaixe', 'Peças grandes, sem bordas pontudas.'],
  [11, 18, 7, 'Tambor infantil', 'De som suave, sem baquetas ou cordões.'],
];
export function Toys({ state }: Actions) {
  const { age } = state.profile;
  const recommendations = (state.referrals || []).filter(
    (item) =>
      (item.kind === 'Brinquedo' || item.kind === 'Afiliado') && item.min <= age && item.max >= age,
  );
  return (
    <View style={{ gap: 17 }}>
      <Title size={27}>Brinquedos por idade</Title>
      <Note>
        Ideias para {ageText(age)}. Confira a indicação do fabricante e o selo do Inmetro.
        Supervisione sempre.
      </Note>
      {recommendations.map((item) => (
        <ReferralCard item={item} key={item.id} />
      ))}
      <Title size={20}>Ideias para brincar</Title>
      {toys
        .filter(([min, max]) => min <= age && max >= age)
        .map(([, , art, title, desc]) => (
          <View style={[s.card, s.row]} key={title}>
            <View style={{ padding: 6, borderRadius: 16, backgroundColor: backgrounds[art] }}>
              <Art id={art} size={65} />
            </View>
            <View style={{ flex: 1, gap: 5 }}>
              <T weight="Extra">{title}</T>
              <Note>{desc}</Note>
            </View>
          </View>
        ))}
      <Note>Exemplos ilustrativos. Apenas os itens com botão de loja têm link de compra.</Note>
    </View>
  );
}
export function exampleGuide(age: number) {
  const question =
    age <= 3
      ? 'Quando você conversa de perto, já percebeu o bebê olhar para o seu rosto?'
      : age <= 6
        ? 'Já percebeu o bebê acompanhar com o olhar um objeto que você mostra?'
        : age <= 9
          ? 'Já observou o bebê estender a mão em direção a um brinquedo próximo?'
          : age <= 12
            ? 'O bebê já explorou um objeto passando de uma mão para a outra?'
            : 'Já observou a criança colocar ou tirar um brinquedo de uma caixa aberta?';
  return {
    question,
    yes: 'Siga o interesse da criança e dê tempo para que ela repita a descoberta se quiser.',
    other:
      'Não transforme a brincadeira em teste. Observe em outro momento, sem forçar. Se tiver dúvidas, converse com o profissional que acompanha a criança.',
  };
}
export function Help({ state, open, go }: Actions) {
  const { age, baby } = state.profile;
  const [ready, setReady] = useState<boolean | null>(null),
    [interest, choose] = useState<number | null>(null);
  const [observed, answer] = useState<boolean | null>(null);
  const guide = state.guidance?.[age] ?? exampleGuide(age);
  const options =
    age <= 3
      ? ['Ouvir a minha voz', 'Olhar figuras']
      : age <= 8
        ? ['Uma troca de olhares', 'Um brinquedo colorido']
        : ['Uma brincadeira em dupla', 'Explorar objetos'];
  const available = byAge(state);
  const suggested =
    available.find((a) =>
      interest === 0
        ? a.category === 'Vínculo'
        : age <= 3
          ? a.art === 5
          : a.category === 'Coordenação' || a.category === 'Movimento',
    ) ?? available[0];
  return (
    <View style={{ gap: 18 }}>
      <Title size={28}>Ajuda com Débora</Title>
      <View style={[s.card, s.row, { backgroundColor: c.lavender, borderWidth: 0 }]}>
        <Art id={8} size={80} />
        <View style={{ flex: 1 }}>
          <T weight="Extra">
            Para {baby} · {ageText(age)}
          </T>
          <T size={14}>Perguntas curtas para escolher uma brincadeira.</T>
        </View>
      </View>
      {ready === null ? (
        <View style={s.group}>
          <Title size={21}>O bebê está acordado, confortável e disposto a brincar?</Title>
          <Button title="Sim, vamos brincar" onPress={() => setReady(true)} />
          <Button sub title="Agora não ou tenho dúvidas" onPress={() => setReady(false)} />
        </View>
      ) : !ready ? (
        <View style={s.card}>
          <Title size={21}>Tudo bem deixar para depois</Title>
          <T>
            Façam uma pausa. Escolha outro momento em que o bebê esteja confortável. Se você estiver
            preocupada com a saúde ou o desenvolvimento, procure o profissional que acompanha o
            bebê.
          </T>
        </View>
      ) : observed === null ? (
        <View style={s.group}>
          <Title size={21}>{guide.question}</Title>
          <Button title="Sim, já observei" onPress={() => answer(true)} />
          <Button sub title="Ainda não ou não sei" onPress={() => answer(false)} />
        </View>
      ) : interest === null ? (
        <View style={s.group}>
          <Title size={21}>O que mais chama a atenção agora?</Title>
          {options.map((opt, i) => (
            <Button key={opt} sub title={opt} onPress={() => choose(i)} />
          ))}
        </View>
      ) : (
        <View style={s.group}>
          <Title size={21}>Uma ideia para vocês</Title>
          <T>{observed ? guide.yes : guide.other}</T>
          <T>
            {interest === 0
              ? 'Faça uma pausa a cada gesto ou som e observe a resposta.'
              : 'Apresente apenas um objeto de cada vez, sem apressar a exploração.'}
          </T>
          {suggested && <Item a={suggested} open={() => open(suggested)} />}
        </View>
      )}
      {ready !== null && (
        <Button
          sub
          icon={RotateCcw}
          title="Recomeçar"
          onPress={() => {
            setReady(null);
            choose(null);
            answer(null);
          }}
        />
      )}
      <Button title="Consultoria com Adriana" onPress={() => go('consult')} />
      <Button title="Ver atividades da fase" icon={ArrowRight} sub onPress={() => go('library')} />
      <Note>
        Fluxo educativo de demonstração, ainda em revisão. Não avalia o desenvolvimento, não dá
        diagnóstico e não substitui uma consulta. Suas respostas não ficam salvas.
      </Note>
    </View>
  );
}
