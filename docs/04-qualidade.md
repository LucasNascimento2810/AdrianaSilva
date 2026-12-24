# Plano de testes e qualidade

CI original (run 46759843817): npm install passou; Expo install --check falhou por quatro incompatibilidades; demais etapas puladas. Versão 0.1.1 alinha dependências ao log e amplia testes de seis para dez. Resultados novos devem ser confirmados no Actions. Toda evidência deve indicar data, ambiente, commit, versão, aparelho/OS, esperado, obtido e status.

| Caso | Cenário | Resultado esperado | Prioridade |
|---|---|---|---|
| QA-001 | npm install, lockfile, Expo Doctor, typecheck e export Android/iOS | Instalação reproduzível e verificações verdes | P0 |
| QA-002 | Abrir app em Android e iOS, navegação e retorno | Sem crash, layout respeita áreas seguras | P0 |
| QA-003 | Idades 0, 3, 4, 6, 7, 9, 10, 12, 13, 18, inválidas | Somente itens publicados e da faixa; bloquear inválidos | P0 |
| QA-004 | Rotina de todos os dias e idades | 1–3 itens distintos elegíveis; futuro não registrável | P0 |
| QA-005 | Favoritos, cronômetro, registro duplicado e reinício | Estado consistente, persistente, sem duplicidade | P1 |
| QA-006 | Offline, erro de armazenamento, background, virada de dia | Falhas tratadas sem perda silenciosa | P1 |
| QA-007 | Duas contas e alteração de ID em API | Nenhum acesso cruzado; servidor rejeita | P0 |
| QA-008 | Rascunho, publicação, lote inválido, mídia e curadoria | Rascunho invisível; validação servidor; mídia autorizada | P0 |
| QA-009 | Vídeo lento, erro, pausa e retomada | Controles utilizáveis; erros e retry claros | P1 |
| QA-010 | Débora com idades/alternativas | Apenas regras educativas aprovadas; sem diagnóstico | P0 |
| QA-011 | Brinquedos/consultoria/parceiros | Links corretos, identificados, sem envio simulado apresentado como real | P1 |
| QA-012 | Assinatura, restauração, cancelamento e webhook repetido | Entitlements consistentes; piloto sem cobrança | P0 |
| QA-013 | Fonte ampliada, leitor de tela, contraste, toque, diferentes telas | Usabilidade e acessibilidade verificadas | P1 |
| QA-014 | Exclusão/retificação, logs, URLs privadas, backup/restore | Fluxos aprovados; privacidade, controle de acesso e recuperação | P0 |
| QA-015 | Upgrade, build assinado e instalação limpa | Versão correta, sem regressão; caminho de rollback definido | P0 |

## Estratégia
Unitários para regras puras; integração para banco/API e autorização; E2E para fluxos críticos; testes físicos Android/iOS; regressão por release. CI atual proposto em .github/workflows/mobile-ci.yml. Lockfile versionado; npm ci obrigatório no CI. Definir metas de desempenho com baseline em aparelhos reais (tempo de abertura, fluidez, vídeo, falhas). Não inventar métricas.

## Compilação adicional e regressão
CI verifica Android debug (Gradle) e iOS simulador (Xcode 27, sem assinatura) após bundles. Lockfile original recuperado do artefato CI #5 e versionado; o CI #8 confirmou o lockfile versionado. Testar data inválida/bissexta, duração inválida, histórico entre faixas, armazenamento corrompido e reset explícito. Testar retorno do background, virada de dia, fonte ampliada, leitor de tela e persistência após reinício em aparelhos. Nenhum teste físico inferido a partir de CI.

## Gate de release
Sem falhas P0/P1 não aceitas, testes obrigatórios verdes, riscos e exceções explicitamente aprovados, revisão de segurança/conteúdo, backup e rollback. Bug report: versão, ambiente, passos, esperado/obtido, gravidade, evidência redigida, correção e reteste.

## Evidências intermediárias de 01/12/2026
- [CI #5](https://github.com/LucasNascimento2810/AdrianaSilva/actions/runs/46770053814): 10 testes aprovados; npm install e Expo install --check aprovados; typecheck reprovado por prop StatusBar.backgroundColor.
- [CI #6](https://github.com/LucasNascimento2810/AdrianaSilva/actions/runs/46770265919): typecheck aprovado após remoção da prop; Expo Doctor 19/20 (splash legado). Removida configuração obsoleta; validar próxima execução. Bundles e builds nativos não executados nessas rodadas.

## DEV-001 / BUG-001 — levantamento 001
- [CI 46769863713](https://github.com/LucasNascimento2810/AdrianaSilva/actions/runs/46769863713): TS2769 App.tsx 51:73, prop StatusBar.backgroundColor ausente no RN 0.88; correção `fa0f71d`.
- [CI #7](https://github.com/LucasNascimento2810/AdrianaSilva/actions/runs/46770500700), `8f1d13e`: verify, Android debug Gradle e iOS Simulator Xcode concluídos com sucesso. 10/10 testes, Expo Doctor 20/20, TypeScript, dependências, ambos exports. Auditoria: 3 moderadas (minimatch transitivo); nenhuma alta/crítica reportada. Não aplicar downgrade forçado para Expo 52.
- Versão 0.1.1 em package/app/lock, Android versionCode 2 e iOS buildNumber 2. CI exige consistência e npm ci nos três jobs. A revalidação está registrada abaixo. Sem teste físico ou distribuição.

## Encerramento DEV-001 — 02/12/2026

Esperado: os três jobs concluídos com sucesso com o lockfile versionado. Resultado: **aprovado (3/3)** no [CI #8](https://github.com/LucasNascimento2810/AdrianaSilva/actions/runs/46772436889), versão 0.1.1, commit `537f6f25dc0c59ac606ffee8842858b725e83138`.

- `verify` (Ubuntu/Node 22): 10/10 unitários, instalação reproduzível, consistência de versão, Expo install --check, TypeScript, Expo Doctor 20/20 e bundles Android/iOS aprovados. A auditoria passou o limiar de alta severidade; três ocorrências moderadas, sem altas/críticas reportadas ([SEC-05.1](https://github.com/LucasNascimento2810/AdrianaSilva/issues/2)).
- `android-native`: Gradle `:app:assembleDebug` aprovado e APK debug anexado à execução; não é evidência de instalação ou distribuição.
- `ios-native`: CocoaPods e compilação no Xcode para simulador aprovados, sem assinatura; não instala em iPhone físico.

Sem teste em aparelhos, dados reais, merge ou publicação. O roteiro e a coleta de evidências físicas seguem em [DEV-002](https://github.com/LucasNascimento2810/AdrianaSilva/issues/3); M0 ainda aberto.
