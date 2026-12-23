// Exemplos editoriais fictícios. Nenhuma atividade deste arquivo foi validada para uso clínico.
export const categories = ['Movimento', 'Percepção', 'Coordenação', 'Vínculo'] as const;
export type Category = (typeof categories)[number];
export type Activity = {
  id: string;
  title: string;
  min: number;
  max: number;
  minutes: number;
  category: Category;
  art: number;
  material: string;
  steps: string[];
  tip: string;
  video?: string;
  localImage?: string;
  localVideo?: string;
};
function sample(
  id: string,
  title: string,
  min: number,
  max: number,
  minutes: number,
  category: Category,
  art: number,
  material: string,
  steps: string[],
  tip: string,
): Activity {
  return { id, title, min, max, minutes, category, art, material, steps, tip };
}
export const examples: Activity[] = [
  sample(
    'bola',
    'Alcance a bola',
    5,
    10,
    5,
    'Movimento',
    9,
    'Uma bola grande, macia e leve, em um tapete firme.',
    [
      'Fique no chão, bem perto do bebê acordado, na posição em que ele já fica confortável.',
      'Mostre a bola e coloque-a ao alcance da mão. Espere o bebê olhar ou tentar tocar.',
      'Se houver interesse, mude a bola um pouco de lado e deixe o bebê explorar sem puxar seus braços.',
    ],
    'Vale só olhar. O tempo é uma sugestão, não uma meta.',
  ),
  sample(
    'som',
    'De onde vem o som?',
    3,
    11,
    3,
    'Percepção',
    1,
    'Chocalho infantil de peça única, de som suave.',
    [
      'Mostre o chocalho na sua mão, longe dos ouvidos do bebê.',
      'Faça um som suave e espere em silêncio. Observe o olhar e a expressão.',
      'Mostre o chocalho do outro lado, mantendo-o visível. Repita se o bebê quiser.',
    ],
    'Faça pausas longas entre os sons para o bebê responder.',
  ),
  sample(
    'blocos',
    'Blocos coloridos',
    6,
    14,
    4,
    'Coordenação',
    2,
    'Dois blocos grandes e macios, próprios para a idade.',
    [
      'Sente-se perto do bebê no chão e mostre um bloco por vez.',
      'Deixe um bloco ao alcance e aguarde. Nomeie a cor que chamou a atenção.',
      'Ofereça o segundo bloco. Deixe que o bebê escolha como explorar.',
    ],
    'Não é preciso empilhar. Tocar e soltar também fazem parte da brincadeira.',
  ),
  sample(
    'olhar',
    'Olho no olho',
    0,
    5,
    2,
    'Vínculo',
    3,
    'Só o seu rosto e um lugar tranquilo.',
    [
      'Com o bebê acordado e confortável, aproxime o rosto sem cobrir o campo de visão.',
      'Sorria e fale com voz tranquila. Faça uma pausa e espere a reação.',
      'Se ele continuar olhando, mova o rosto devagar para o lado e volte ao centro.',
    ],
    'Se o bebê desviar o olhar, dê um tempo.',
  ),
  sample(
    'voz',
    'A sua voz',
    0,
    8,
    3,
    'Vínculo',
    0,
    'Uma canção tranquila que você conheça.',
    [
      'Acomode o bebê com segurança no colo, com cabeça e pescoço bem apoiados.',
      'Cante uma frase curtinha, em volume baixo, e faça uma pausa.',
      'Observe a expressão do bebê antes de cantar de novo.',
    ],
    'Uma frase repetida já vira uma brincadeira.',
  ),
  sample(
    'livro',
    'Meu primeiro livro',
    0,
    18,
    4,
    'Percepção',
    5,
    'Um livro infantil de páginas firmes com figuras grandes.',
    [
      'Segure o livro diante do bebê sem apoiar o livro sobre ele.',
      'Aponte para uma figura e diga o nome dela. Espere um pouco antes de virar a página.',
      'Siga o interesse do bebê. Volte à figura preferida ou encerre a leitura.',
    ],
    'Você pode contar a história com suas palavras.',
  ),
  sample(
    'coelho',
    'Cadê o coelhinho?',
    4,
    12,
    3,
    'Vínculo',
    8,
    'Brinquedo macio, lavável e sem peças removíveis.',
    [
      'Mostre o brinquedo e diga o nome dele.',
      'Esconda o brinquedo atrás das suas costas, deixando uma parte à vista.',
      'Pergunte onde ele está. Mostre de novo e espere a reação do bebê.',
    ],
    'Esconda apenas o brinquedo. Deixe o rosto do bebê sempre livre.',
  ),
  sample(
    'argolas',
    'Argolas de cores',
    9,
    18,
    5,
    'Coordenação',
    4,
    'Encaixe infantil de argolas grandes, adequado à idade.',
    [
      'No chão, mostre como retirar uma argola do suporte.',
      'Ofereça uma argola e deixe a criança explorá-la livremente.',
      'Demonstre como devolver a argola. Convide a criança a tentar, sem guiar a mão à força.',
    ],
    'A sequência das cores não importa.',
  ),
  sample(
    'rolar',
    'A bola vai e volta',
    10,
    18,
    5,
    'Movimento',
    6,
    'Bola grande e leve em um espaço livre no chão.',
    [
      'Fique de frente para a criança em uma posição que ela mantenha sozinha com conforto.',
      'Role a bola lentamente até as mãos dela e aguarde.',
      'Abra os braços para convidá-la a devolver a bola. Se preferir, ela pode só tocar.',
    ],
    'Comece bem perto e mantenha a bola no chão.',
  ),
  sample(
    'ritmo',
    'No ritmo do tambor',
    11,
    18,
    4,
    'Percepção',
    7,
    'Tambor infantil de som suave, sem baquetas ou cordões.',
    [
      'Apoie o tambor no chão e dê um toque leve com a palma da mão.',
      'Faça uma pausa e convide a criança a tocar também.',
      'Alterne uma batida e uma pausa, imitando o ritmo que a criança sugerir.',
    ],
    'Mantenha o volume agradável e distante dos ouvidos.',
  ),
  sample(
    'torre',
    'Uma torre a dois',
    12,
    18,
    5,
    'Coordenação',
    2,
    'Três blocos grandes e leves, próprios para a idade.',
    [
      'Mostre como colocar um bloco sobre outro no chão.',
      'Ofereça um bloco para a criança escolher onde colocá-lo.',
      'Desmontem a torre juntos e brinquem de novo se houver interesse.',
    ],
    'Desmontar pode ser a parte favorita.',
  ),
  sample(
    'gestos',
    'Imite meu gesto',
    9,
    18,
    3,
    'Vínculo',
    3,
    'Somente vocês dois em um lugar tranquilo.',
    [
      'De frente para a criança, acene e sorria.',
      'Espere uma resposta. Repita o gesto que ela fizer.',
      'Experimente bater palmas devagar e deixe que ela assuma a vez.',
    ],
    'Respeite o ritmo da criança. Não há gesto certo ou errado.',
  ),
];
