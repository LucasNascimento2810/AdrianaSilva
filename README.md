# Mooo Babys · versão de demonstração 0.1

Aplicativo nativo em React Native e Expo SDK 58 para Android e iOS. As telas das famílias também rodam na web. O painel editorial usa a versão web, sem WebView. A instalação do ambiente não requer Vercel, banco remoto ou credenciais.

**Esta entrega é local. Não use dados reais de famílias, prontuários ou mídias identificáveis.** O perfil inicial de Marina e Léo, as ilustrações, a marca provisória e os 12 exemplos não são material aprovado para orientação ao público. Não houve publicação nem integração de cobrança.

## Ver em dois minutos

Para executar pelo repositório, instale as dependências com `npm ci` e use `npm run web`. Para gerar uma prévia independente, execute `npm run build:web` e depois `node scripts/preview.cjs`. Abra `Mooo-Babys.html` no Chrome ou Edge. O arquivo gerado contém o app web, as imagens e as fontes. Funciona sem servidor. Links externos e vídeos por URL precisam de conexão. Alterações são específicas deste arquivo, navegador e aparelho; mover o HTML pode separar os dados. Navegação anônima pode descartá-los.

1. Use **Começar**, pause o cronômetro, toque no coração, marque a reação e escreva uma observação fictícia. Marque a atividade como feita e confira **Mais → Histórico**.
2. Em **Rotina**, navegue entre semanas. Uma data futura permite ler, mas não concluir. Em **Foco e lembretes**, selecione até duas atividades para hoje e amanhã. Na web, importe o `.ics` baixado no calendário. O arquivo sozinho não ativa alertas. Em Android e iOS, a notificação diária depende da permissão e das políticas de bateria do aparelho.
3. Toque no urso para mudar a idade. A seleção é feita em meses completos, de 0 a 18, sem pedir a data de nascimento. O conteúdo muda, favoritos de outras fases ficam ocultos, o foco é desfeito e o histórico permanece. É um único perfil fictício por instalação.
4. Em **Mais → Ajuda com Débora**, teste respostas diferentes. Não é um chat ou avaliação clínica. As respostas não são gravadas. Abra **Consultoria com Adriana** para ver o benefício e canal de atendimento, quando cadastrados.
5. No navegador, abra **Mais → Painel profissional**. Em **Importar**, carregue o modelo e importe. Em **Conteúdo**, abra o rascunho, ajuste a faixa etária, revise e publique no teste. Em **Programação**, selecione o mês e o dia da semana; escolha de uma a três sugestões. A primeira vira destaque. O foco temporário tem prioridade. Sem seleção manual, o app monta uma rotina a partir do catálogo elegível.
6. Em **Links**, cadastre um brinquedo, link de afiliado, indicação ou patrocínio. Afiliados e publicidade aparecem identificados, sem misturar anúncios com atividades. O benefício e o endereço da primeira consulta também ficam aqui. Em **Débora**, personalize a pergunta e duas respostas por mês. **Opiniões** reúne somente os testes do próprio navegador.

## Abrir o código e executar

Use Node.js compatível (ambiente de desenvolvimento usado: 24.7) e npm. Na pasta extraída, onde está `package.json`:

```sh
npm ci
npm start
```

Com computador e celular na mesma rede, use uma versão do Expo Go compatível com o SDK 58: no Android, leia o QR no Expo Go; no iPhone, use a câmera. Se o cliente instalado não suportar o SDK ou um módulo nativo, use uma compilação de desenvolvimento compatível. `npm run web` inicia apenas a versão do navegador. `npm run android` e `npm run ios` usam o ambiente local configurado; o simulador de iOS exige macOS. Não há instalador assinado neste pacote.

```sh
npm run check
npm test
npm run build:web
node scripts/preview.cjs
npx expo export --platform android --platform ios --output-dir dist-native
```

O último comando exporta os pacotes JavaScript/Hermes, não gera APK ou IPA. `eas.json` traz o perfil `preview` para um futuro APK interno. Valide o identificador provisório `br.com.mooobabys.piloto`, a titularidade das contas e a assinatura antes de criar builds externos. Não substitua o protótipo público por esta demonstração local.

## Conteúdo e armazenamento

- A importação aceita um array JSON de 1 a 100 itens, limitado a 500 mil caracteres. O próprio painel contém o modelo. `art` corresponde às opções visuais de 0 a 9. Use o rótulo exato da categoria. Duração: 1–30 minutos. Passos: 1–8 linhas de até 240 caracteres. A aprovação é individual. O editor admite URL HTTPS direta para um vídeo; não use link de página de curso ou credenciais em URL.
- No painel, os anexos opcionais aceitam imagem PNG, JPEG ou WebP e vídeo MP4 ou WebM de até 50 MB cada, conforme quota e codecs do navegador. Arquivos ficam no IndexedDB daquele navegador. A confirmação não substitui autorização escrita, revisão dos cortes e proteção de rostos. Não há envio ao servidor. Desvincular não apaga a cópia física; para remover todo o teste, limpe os dados locais do site/navegador.
- Preferências e registros fictícios usam AsyncStorage local, sem criptografia ou sincronização. O painel web não tem controle real de acesso nesta demonstração. **Mais → Perfil da família → Limpar dados da família** limpa os testes familiares, não o catálogo editorial nem os arquivos do painel. O aplicativo não recebe vídeos das famílias.
- `src/model.ts` contém as regras de negócio, `src/catalog.ts` os exemplos, `src/Admin.web.tsx` e `src/Settings.web.tsx` o painel. Consulte `ILUSTRACOES.md` para os prompts e caminhos dos recursos provisórios.
