# Registro de decisões e status

## 2026-12-01
- Projeto: protótipo Passinhos HTML na raiz; primeira migração native no PR #1 (draft).
- Decisão: React Native + Expo, Android/iOS, sem WebView; manter demo/painel web. Identidade e package ID provisórios.
- Estado confirmado: código enviado; nenhuma compilação, build assinado ou execução de teste comprovada. Piloto real não liberado. Contas e backend não configurados.
- Próxima ação: DEV-001, depois DEV-002. Não promover para main antes de verificação.
- Decisão a validar: piloto mobile no lugar ou em complemento ao piloto web descrito na proposta; sem impacto comercial assumido.
- Documentação técnica inicial adicionada a este ramo. Sem dados privados ou valores comerciais.

## Modelo de decisão
ID, data, contexto, opções, decisão, motivos, impactos, responsável/aprovador, links de PR e requisito, revisão prevista.

## Modelo de atualização de trabalho
Data / tarefa / requisito / estado / mudança / branch e PR / commit / testes executados (com resultado) / bloqueios / próxima ação / aceite.

## Modelo de aprovação
Artefato, versão, data, critério, quem aprovou, ressalvas, evidência privada se houver. Nunca registrar como aprovado sem confirmação.

## Changelog
### 0.1.0 — prévia técnica (não publicada)
- Migração inicial de catálogo, navegação e rotina demonstrativos; EAS e pipeline proposto.
- Documentação de engenharia, requisitos, roadmap, testes, segurança e release.
- Pendências: validação da build, backend, vídeo, conteúdo, billing e distribuição.

### 0.1.1 — endurecimento técnico (não publicada)
- CI original #3 instalou dependências, falhou em Expo install --check: Expo ~58.1.0, RN 0.88.1, tipos React ~19.3.0 e TS ~6.0.3 exigidos.
- Dependências alinhadas, validação de calendário/duração e armazenamento, reset explícito, atualização do relógio ao retornar ao app, componentes e tema separados.
- CI ampliado: testes de domínio, artefato de lockfile, bundles e compilação nativa de desenvolvimento (Android debug/iOS simulador sem assinatura).
- Sem merge, sem publicação, sem dados reais. Resultados finais registrados no encerramento abaixo; distribuição interna e testes físicos continuam pendentes.

- CI #5: 10/10 testes passaram, npm install e compatibilidade Expo aprovados. Typecheck falhou na prop StatusBar.backgroundColor removida no RN 0.88; corrigida em fa0f71d.
- CI #6: testes, dependências e typecheck passaram. Expo Doctor 19/20: propriedade splash legada inválida no SDK 58; removida nesta revisão. Splash personalizado fica para identidade aprovada. Lockfile foi gerado como artefato, ainda não versionado.

#### DEV-001 / BUG-001 — levantamento 001
- BUG-001 reproduzido no CI 46769863713 (App.tsx 51:73, TS2769); prop incompatível removida em `fa0f71d`. CI #7 em `8f1d13e` passou integralmente: verify, Android debug e iOS simulador; 10/10 unitários, 20/20 Doctor, TypeScript, exports Android/iOS.
- Lockfile real v3 recuperado do CI #5, validado contra manifest e versionado. `npm ci` obrigatório; guard de consistência de versão 0.1.1 em package/app/lock. Revisão confirmada pelo CI #8.
- Risco: 3 ocorrências moderadas de minimatch via Expo fingerprint; auditoria não reportou altas/críticas. Não usar fix --force que rebaixaria Expo 58 para 52. Tratar antes de lançamento.
- Sem alteração da demo web, merge, publicação, credenciais ou dados reais. DEV-002 permanece teste físico com build apropriado.

#### 2026-12-02 — DEV-001 concluída (v0.1.1)
- [CI #8](https://github.com/LucasNascimento2810/AdrianaSilva/actions/runs/46772436889) integralmente aprovado em `537f6f2`: verify, Gradle Android debug e iOS simulador sem assinatura. Lockfile versionado validado com `npm ci`.
- APK debug é artefato técnico; nenhum build interno assinado ou teste físico confirmado. M0 fica aberto até [DEV-002](https://github.com/LucasNascimento2810/AdrianaSilva/issues/3).
- Três ocorrências moderadas registradas em [SEC-05.1](https://github.com/LucasNascimento2810/AdrianaSilva/issues/2); reavaliar antes do lançamento. PR #1 continua rascunho; sem merge ou publicação.
