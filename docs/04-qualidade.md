# Plano de testes e qualidade

Não há resultados aprovados registrados neste documento. Os seis testes unitários de model.ts foram escritos, mas execução ainda precisa ser comprovada. Toda evidência deve indicar data, ambiente, commit, versão, aparelho/OS, esperado, obtido e status.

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
Unitários para regras puras; integração para banco/API e autorização; E2E para fluxos críticos; testes físicos Android/iOS; regressão por release. CI atual proposto em .github/workflows/mobile-ci.yml. Guardar lockfile depois da primeira instalação validada; usar npm ci em CI após isso. Definir metas de desempenho com baseline em aparelhos reais (tempo de abertura, fluidez, vídeo, falhas). Não inventar métricas.

## Gate de release
Sem falhas P0/P1 não aceitas, testes obrigatórios verdes, riscos e exceções explicitamente aprovados, revisão de segurança/conteúdo, backup e rollback. Bug report: versão, ambiente, passos, esperado/obtido, gravidade, evidência redigida, correção e reteste.
