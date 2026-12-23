import { useState } from 'react';
import { Linking, View } from 'react-native';
import { ExternalLink, HandHeart, MessageSquare, Store, Ticket } from 'lucide-react-native';
import { validLink, type Referral, type State, type AdminProps } from './model';
import { Art, Button, c, Chip, Field, Note, s, T, Title } from './ui';
import type { Actions } from './Home';

function External({ url, title }: { url: string; title: string }) {
  const [failed, fail] = useState(false);
  if (!validLink(url)) return <Note>Link indisponível.</Note>;
  return (
    <View style={{ gap: 5 }}>
      <Button
        sub
        title={title}
        icon={ExternalLink}
        onPress={() => {
          fail(false);
          Linking.openURL(url).catch(() => fail(true));
        }}
      />
      <Note>
        {failed ? 'Não foi possível abrir o endereço.' : `Site externo · ${new URL(url).hostname}`}
      </Note>
    </View>
  );
}
export function ReferralCard({ item }: { item: Referral }) {
  const toy = item.kind === 'Afiliado' || item.kind === 'Brinquedo';
  return (
    <View style={s.card}>
      <View style={s.row}>
        {toy ? (
          <Art id={item.art} size={65} />
        ) : (
          <View style={[s.circle, { backgroundColor: c.yellow }]}>
            <Store size={21} color={c.ink} />
          </View>
        )}
        <View style={{ flex: 1 }}>
          <T size={13} weight="Extra" color={c.green}>
            {item.kind === 'Patrocínio'
              ? 'Publicidade · Patrocínio'
              : item.kind === 'Afiliado'
                ? 'Link de afiliado'
                : item.kind}
          </T>
          <Title size={18}>{item.name}</Title>
        </View>
      </View>
      <T size={15}>{item.description}</T>
      {item.kind === 'Afiliado' && (
        <Note>A compra por este link pode gerar comissão para quem indicou o produto.</Note>
      )}
      <External url={item.url} title={toy ? 'Ver na loja' : 'Conhecer parceiro'} />
    </View>
  );
}
export function Partners({ state }: { state: State }) {
  const [kind, choose] = useState<'Indicação' | 'Patrocínio'>('Indicação');
  const list = (state.referrals || []).filter((r) => r.kind === kind);
  return (
    <View style={{ gap: 18 }}>
      <Title size={26}>Parceiros e patrocínios</Title>
      <View style={s.chips}>
        <Chip
          title="Indicações"
          active={kind === 'Indicação'}
          onPress={() => choose('Indicação')}
        />
        <Chip
          title="Patrocínios"
          active={kind === 'Patrocínio'}
          onPress={() => choose('Patrocínio')}
        />
      </View>
      {list.map((item) => (
        <ReferralCard key={item.id} item={item} />
      ))}
      {!list.length && (
        <View style={[s.card, { alignItems: 'center' }]}>
          <Art id={0} size={92} />
          <Title size={19}>
            {kind === 'Indicação' ? 'Sem indicações no momento' : 'Sem anúncios no momento'}
          </Title>
          <Note>
            {kind === 'Indicação'
              ? 'Aqui entram lojas e serviços indicados pela Adriana.'
              : 'Conteúdos pagos aparecem identificados como publicidade, separados das atividades.'}
          </Note>
        </View>
      )}
    </View>
  );
}
export function Consult({ state }: { state: State }) {
  const info = state.consultation;
  return (
    <View style={{ gap: 18 }}>
      <Title size={26}>Consultoria com Adriana</Title>
      <View style={[s.card, { backgroundColor: c.peach, borderWidth: 0 }]}>
        <HandHeart size={32} color={c.green} />
        <Title size={21}>Um momento para suas dúvidas</Title>
        <T>
          O atendimento individual é opcional e separado do aplicativo. Confirme disponibilidade,
          formato e valores antes de agendar.
        </T>
      </View>
      <View style={s.card}>
        <Title size={20}>Primeira consulta</Title>
        <T>
          {info?.benefit || 'O benefício para quem chega pelo Mooo Babys ainda está em definição.'}
        </T>
        {info?.url ? (
          <External url={info.url} title="Consultar disponibilidade" />
        ) : (
          <Note>O canal de agendamento ainda não foi informado.</Note>
        )}
      </View>
    </View>
  );
}
export function Pilot({ go }: Actions) {
  return (
    <View style={{ gap: 18 }}>
      <Title size={26}>Acesso e assinatura</Title>
      <View style={s.card}>
        <Ticket size={29} color={c.green} />
        <Title size={21}>Demonstração gratuita</Title>
        <T>
          Esta versão é para testes. Não há cobrança, renovação automática nem cadastro de cartão.
        </T>
        <Note>
          Uma assinatura mensal está prevista após a validação com famílias. O preço e as condições
          ainda não foram definidos.
        </Note>
      </View>
      <Button icon={MessageSquare} title="Avaliar o aplicativo" onPress={() => go('feedback')} />
    </View>
  );
}
export function Feedback({ state, update, notify }: AdminProps) {
  const [rating, rate] = useState(''),
    [comment, change] = useState(''),
    [sent, done] = useState(false);
  return (
    <View style={{ gap: 18 }}>
      <Title size={26}>Avaliar o aplicativo</Title>
      <Note>
        Teste local: esta opinião fica neste navegador ou aparelho. Não inclua nomes nem informações
        de saúde.
      </Note>
      {sent ? (
        <View style={s.card}>
          <Title size={20}>Opinião registrada aqui</Title>
          <Note>Nenhuma mensagem foi enviada.</Note>
          <Button
            sub
            title="Registrar outra opinião"
            onPress={() => {
              rate('');
              change('');
              done(false);
            }}
          />
        </View>
      ) : (
        <>
          <T weight="Extra">Foi fácil escolher uma atividade?</T>
          <View style={s.chips}>
            {['Sim', 'Em parte', 'Não'].map((r) => (
              <Chip key={r} title={r} active={r === rating} onPress={() => rate(r)} />
            ))}
          </View>
          <Field
            label="O que você mudaria? (opcional)"
            multiline
            maxLength={400}
            value={comment}
            onChangeText={change}
          />
          <Button
            title="Guardar opinião neste aparelho"
            disabled={!rating}
            onPress={() => {
              update({
                ...state,
                feedback: [{ rating, comment: comment.trim() }, ...(state.feedback || [])],
              });
              done(true);
              notify('Opinião salva localmente');
            }}
          />
        </>
      )}
    </View>
  );
}
