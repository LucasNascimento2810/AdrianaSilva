// Imported from the reviewed web demo snapshot; examples are not clinically approved.
export type Activity = {id:string;title:string;category:string;min:number;max:number;time:number;materials:string;description:string;steps:string[];safety:string;emoji:string;color:string;published:boolean};
type RawActivity=[string,string,string,number,number,number,string,string,string[],string,string,string];
const raw: RawActivity[] = [

    ['a1','Olhar e acompanhar','Percepção',0,3,3,'Cartão com contraste','Uma brincadeira de observação e atenção visual.',['Escolha um momento em que o bebê esteja acordado e tranquilo.','Apresente um cartão de alto contraste a uma distância confortável.','Movimente-o devagar e acompanhe as reações do bebê.'],'A atividade deve ser tranquila e interrompida diante de sinais de cansaço.','👀','peach'],
    ['a2','Conversa e movimento','Movimento',0,3,4,'Nenhum','Um momento de conexão por meio da voz e de movimentos espontâneos.',['Deite o bebê em uma superfície segura, sempre supervisionado.','Fale suavemente e mantenha contato visual.','Observe os movimentos livres de braços e pernas.'],'Evite movimentar ou forçar as articulações do bebê.','☀️','yellow'],
    ['a3','Tempo de bruços com supervisão','Movimento',0,3,3,'Tapete firme e seguro','Uma oportunidade de brincar de bruços quando o bebê está acordado.',['Escolha uma superfície firme e segura, com o bebê acordado.','Posicione-se à frente para conversar e incentivar a interação.','Observe o conforto do bebê e encerre a atividade se necessário.'],'Somente acordado e sob supervisão contínua de um adulto. Para dormir, o bebê deve ficar de barriga para cima.','🌼','mint'],
    ['a4','Alcançando o brinquedo','Coordenação',4,6,5,'Brinquedo leve e apropriado','Convide o bebê a explorar movimentos para alcançar um brinquedo.',['Prepare um espaço seguro e confortável.','Mostre um brinquedo apropriado perto do campo de visão e de alcance.','Dê tempo para o bebê experimentar movimentos espontâneos.'],'Não force o alcance e evite brinquedos pequenos, pontiagudos ou com peças soltas.','🧸','peach'],
    ['a5','Sons que convidam a olhar','Percepção',4,6,4,'Chocalho apropriado para a idade','Uma brincadeira de atenção aos sons e à sua origem.',['Acomode o bebê em posição confortável e segura.','Produza um som suave com um chocalho adequado.','Observe como ele responde à sua voz e ao som.'],'Evite sons altos e objetos com peças pequenas que possam se soltar.','🎵','lav'],
    ['a6','Explorando texturas','Coordenação',4,6,5,'Tecidos grandes, limpos e seguros','Explore sensações táteis em uma brincadeira acompanhada.',['Separe tecidos apropriados, sem partes pequenas ou soltas.','Apresente uma textura por vez ao bebê.','Observe suas expressões e interrompa se houver desconforto.'],'Supervisão contínua. Nunca coloque tecidos soltos sobre o rosto ou próximo às vias aéreas.','🪁','mint'],
    ['a7','Brinquedo ao alcance','Movimento',7,9,6,'Brinquedo grande e seguro','Crie oportunidades para que o bebê busque objetos no seu próprio ritmo.',['Prepare um tapete firme em um espaço desimpedido.','Coloque um brinquedo seguro a curta distância.','Incentive a exploração sem forçar posturas.'],'Não puxe o bebê pelos braços e não o deixe sem supervisão.','🧩','yellow'],
    ['a8','Objetos de uma mão para outra','Coordenação',7,9,5,'Brinquedo fácil de segurar','Uma brincadeira livre com objetos apropriados.',['Ofereça um objeto seguro e de tamanho adequado.','Dê espaço para a criança segurar e explorar.','Observe se experimenta trocar o objeto entre as mãos.'],'Evite peças pequenas e observe continuamente.','🪀','lav'],
    ['a9','Um caminho para explorar','Movimento',10,12,7,'Tapete e brinquedos seguros','Uma proposta de exploração do espaço com liberdade de movimento.',['Organize um espaço livre de obstáculos perigosos.','Distribua brinquedos adequados próximos do bebê.','Convide-o a explorar do jeito que já consegue fazer.'],'Não force o bebê a engatinhar ou ficar em pé.','🧸','mint'],
    ['a10','Dentro e fora','Coordenação',10,12,6,'Potes grandes e objetos seguros','Descubra possibilidades de colocar e retirar objetos.',['Separe um recipiente grande e objetos sem risco de engasgo.','Demonstre uma vez como colocar um objeto dentro.','Deixe o bebê experimentar livremente.'],'Use apenas objetos adequados à idade, sem peças pequenas ou bordas cortantes.','🧺','peach'],
    ['a11','Bola que vai e volta','Coordenação',13,18,8,'Bola macia de tamanho seguro','Brincadeira de interação com uma bola macia.',['Escolha um espaço livre e seguro.','Sente-se próximo da criança e role a bola suavemente.','Incentive a interação respeitando a forma de brincar da criança.'],'Não utilize bolas pequenas e evite superfícies escorregadias.','⚽','lav'],
    ['a12','Descobrindo caminhos','Equilíbrio',13,18,6,'Espaço livre e apoio estável','Oportunidade de explorar deslocamentos em um ambiente seguro.',['Retire objetos perigosos do caminho.','Disponibilize apoio firme apenas se a criança já o utiliza.','Acompanhe os movimentos espontâneos sem exigir passos.'],'Não force a criança a andar ou se equilibrar sem preparo.','🌿','mint'],
    ['a13','Circuito de descobertas','Equilíbrio',19,24,8,'Almofadas estáveis e espaço seguro','Pequenos desafios lúdicos para explorar movimentos.',['Organize um percurso simples, baixo e sem risco de queda.','Mostre o caminho e convide a criança a experimentar.','Adapte a brincadeira ao interesse e à capacidade da criança.'],'Sempre ao lado da criança. Evite alturas, pisos escorregadios e obstáculos instáveis.','🌈','yellow'],
    ['a14','Rolar e encontrar a bola','Coordenação',19,24,7,'Bola macia grande','Uma brincadeira de movimento compartilhado.',['Sente-se no chão com a criança.','Role uma bola macia devagar.','Convide-a a empurrar ou buscar a bola à sua maneira.'],'Supervisione toda a brincadeira e escolha bola apropriada à faixa etária.','⚽','peach']
  
];

const extra: Activity[] = [
{id:'b1',title:'A dança das mãos',category:'Coordenação',min:0,max:3,time:3,materials:'Nenhum',description:'Um convite carinhoso para observar os movimentos espontâneos das mãos.',steps:['Escolha um momento em que o bebê esteja confortável e acordado.','Aproxime seu rosto, converse e observe os movimentos espontâneos das mãos.','Responda com voz suave e respeite sinais de cansaço.'],safety:'Não force movimentos das mãos ou articulações. Interrompa diante de desconforto.',emoji:'🖐️',color:'lav',published:true},
{id:'b2',title:'Rolando a bola macia',category:'Coordenação',min:7,max:9,time:5,materials:'Bola grande e macia',description:'Brinquem de seguir uma bola devagar com os olhos e o corpo.',steps:['Prepare um espaço seguro no chão.','Role a bola devagar e convide o bebê a observar ou interagir.','Deixe que explore com os movimentos que já consegue realizar.'],safety:'Escolha uma bola de tamanho seguro e acompanhe a atividade o tempo todo.',emoji:'🏐',color:'peach',published:true},
{id:'b3',title:'Brincando com potes',category:'Coordenação',min:10,max:12,time:6,materials:'Recipientes grandes e seguros',description:'Objetos que entram e saem podem virar uma pequena descoberta.',steps:['Ofereça recipientes resistentes, sem tampas pequenas.','Demonstre uma vez e deixe a criança experimentar.','Observe as formas próprias que ela encontra para brincar.'],safety:'Objetos grandes, íntegros, sem risco de engasgo. Supervisão contínua.',emoji:'🪣',color:'yellow',published:true},
{id:'b4',title:'Passeio dos bichinhos',category:'Movimento',min:13,max:18,time:6,materials:'Brinquedos grandes e macios',description:'Uma brincadeira de deslocamento livre ao redor de brinquedos.',steps:['Organize um ambiente amplo, seguro e sem obstáculos perigosos.','Disponha brinquedos grandes em pontos próximos.','Convide a criança a explorar sem exigir formas específicas de locomoção.'],safety:'Não force passos ou posições que a criança ainda não adota espontaneamente.',emoji:'🐻',color:'mint',published:true},
{id:'b5',title:'Dança dos lenços',category:'Coordenação',min:19,max:24,time:5,materials:'Lenço grande e seguro',description:'Movimentos livres de braços ao som de uma música tranquila.',steps:['Escolha um lenço grande sem peças soltas.','Balance o tecido perto de você e convide a criança a brincar.','Estimule a imitação e movimentos livres, sem cobrança.'],safety:'Não cubra rosto ou vias aéreas. Atividade sempre acompanhada.',emoji:'🎀',color:'lav',published:true},
{id:'b6',title:'Caminho de almofadas',category:'Equilíbrio',min:19,max:24,time:7,materials:'Almofadas baixas e firmes',description:'Explore um percurso baixo, seguro e divertido no chão.',steps:['Monte um caminho simples e baixo em superfície antiderrapante.','Demonstre e convide a criança a descobrir o percurso.','Acompanhe de perto e adapte o desafio às habilidades já presentes.'],safety:'Evite alturas, instabilidade e risco de quedas. Não force equilíbrio.',emoji:'☁️',color:'peach',published:true}
];

export const activities: Activity[] = [...raw.map(([id,title,category,min,max,time,materials,description,steps,safety,emoji,color])=>({id,title,category,min,max,time,materials,description,steps,safety,emoji,color,published:true})),...extra].filter(a=>a.max<=18);
export function available(age:number){return Number.isInteger(age)&&age>=0&&age<=18?activities.filter(a=>a.published&&a.min<=age&&age<=a.max):[]}
export function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function dayOffset(n:number,base=new Date()){const d=new Date(base);d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d}
export function dailyPlan(age:number,d:Date){const a=available(age);if(!a.length)return [];const offset=(d.getDay()+6)%7;return Array.from({length:Math.min(3,a.length)},(_,i)=>a[(offset*2+i)%a.length]);}
export type RecordItem={id:string;date:string;minutes:number};
export function isCalendarDate(value:unknown): value is string {
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const date=new Date(value+'T00:00:00.000Z');
  return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value;
}
export function recordActivity(history:RecordItem[],age:number,id:string,date:string,minutes:number,today=dateKey()){
  if(!available(age).some(a=>a.id===id)||!isCalendarDate(date)||!isCalendarDate(today)||date>today||!Number.isFinite(minutes)||!Number.isSafeInteger(Math.floor(minutes))||minutes<0||history.some(h=>h.id===id&&h.date===date))return history;
  return [...history,{id,date,minutes:Math.floor(minutes)}];
}
export type Demo={age:number;favorites:string[];history:RecordItem[]};
export const initialDemo=():Demo=>({age:6,favorites:[],history:[]});
// Fail closed on malformed data. The user may explicitly reset the fictional demo.
export function decodeDemo(raw:string):Demo {
  const value:unknown=JSON.parse(raw);
  if(!value||typeof value!=='object')throw new Error('Invalid demo');
  const d=value as Partial<Demo>;
  if(typeof d.age!=='number'||!Number.isInteger(d.age)||d.age<0||d.age>18||!Array.isArray(d.favorites)||!Array.isArray(d.history))throw new Error('Invalid demo');
  const ids=new Set(activities.map(a=>a.id));
  if(!d.favorites.every(id=>typeof id==='string'&&ids.has(id)))throw new Error('Invalid favorites');
  const seen=new Set<string>();
  const history=d.history.map(h=>{
    if(!h||typeof h.id!=='string'||!ids.has(h.id)||!isCalendarDate(h.date)||typeof h.minutes!=='number'||!Number.isSafeInteger(h.minutes)||h.minutes<0)throw new Error('Invalid history');
    const key=h.id+':'+h.date;
    if(seen.has(key))throw new Error('Duplicate history');
    seen.add(key);
    return {id:h.id,date:h.date,minutes:h.minutes};
  });
  return {age:d.age,favorites:[...new Set(d.favorites)],history};
}

export const phases=[[0,3,'Primeiros movimentos'],[4,6,'Explorando o próprio corpo'],[7,9,'Tempo de explorar'],[10,12,'Novas possibilidades'],[13,18,'Pequenas grandes descobertas']] as const;
export function phase(age:number){return phases.find(([min,max])=>min<=age&&age<=max)?.[2]??'Perfil de demonstração'}
