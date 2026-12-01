# Passinhos · aplicativo nativo (prévia técnica 0.1.1)

React Native + Expo SDK 58 + TypeScript. Android e iOS, sem WebView. O protótipo web na raiz permanece intacto e independente do app. Identidade, nome e identificadores de pacote provisórios. Não distribua a famílias reais antes de aprovação do conteúdo e da infraestrutura.

## Executar localmente

Requisitos: Node >=22.13, npm, Expo Go compatível com SDK 58 (ou development build).

```bash
cd mobile
npm install # use npm ci once the validated lockfile is committed
npx expo install --check
npm run typecheck
npm test
npx expo-doctor
npx expo start
```

Leia o QR code no Expo Go. Se a rede bloquear o acesso, tente `npx expo start --tunnel`. Não use dados reais. Para testar emuladores configurados: `npm run android` ou `npm run ios` (iOS Simulator requer macOS).

## Distribuição interna (independente do servidor de desenvolvimento)

```bash
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --profile preview --platform android
```

O perfil preview produz APK Android para instalação por link. Para iOS, registre os dispositivos e use uma conta Apple Developer habilitada: `npx eas-cli@latest device:create` e `npx eas-cli@latest build --profile preview --platform ios`. Alternativamente, TestFlight requer build storeBeta, App Store Connect e submissão. Não há projeto EAS vinculado ou binário publicado neste commit. Valide o identificador do aplicativo com a cliente antes de registrar nas lojas.

## Escopo desta primeira implementação

- Navegação e componentes React Native, áreas seguras, catálogo de 16 atividades fictícias reaproveitadas da demonstração web, filtro exclusivo 0–18 meses, favoritos, rotina semanal, cronômetro, histórico local e bloqueio de registros futuros/duplicados.
- Perfil fictício sem nomes reais, central Débora de perguntas e resposta educacional fixa sem IA, vitrine ilustrativa e consultoria simulada; assinatura somente informativa, sem cobrança.
- Armazenamento local não criptografado de dados de teste; não sincroniza com o site, não possui autenticação nem backend. Vídeo é placeholder, não um player. Sem notificações e sem dados clínicos reais.

## Gates antes do piloto

1. Instalação de dependências e lockfile, typecheck, Expo Doctor e bundles Android/iOS.
2. Smoke test em aparelhos físicos, navegação, filtros de idade, persistência após reiniciar, cronômetro e registros. Verificar acessibilidade, fonte ampliada, tamanhos de tela e interrupções do app.
3. Identidade final, autenticação dos responsáveis, consentimento/privacidade LGPD (dados infantis), autorização de vídeos, backend com controle de acesso e exclusão de conta, painel profissional integrado, curadoria e mídia. Conteúdo e regras da Débora aprovados pela Adriana, sem diagnóstico.
4. APK/TestFlight apenas com dados fictícios até passar pelos gates de privacidade e conteúdo. Piloto de 10–15 responsáveis após validação.
5. Cobrança posterior ao piloto, conforme regras das lojas para assinaturas digitais. Contas e taxas de lojas em nome da cliente conforme proposta.

O CI registra os resultados por commit. O APK debug de CI, se gerado, é para desenvolvimento (pode depender do Metro); não substitui o APK EAS preview autônomo. A compilação iOS de CI é para simulador, sem assinatura, não instalável em iPhone físico. Consulte docs/04-qualidade.md e docs/07-registro.md. Não distribua o protótipo a famílias reais.
