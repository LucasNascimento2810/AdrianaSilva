# Roadmap e backlog

Plano de engenharia baseado nas fases propostas; datas e início formal dependem do contrato e disponibilidade de materiais. Antecipar desenvolvimento mobile não altera unilateralmente os marcos comerciais.

| Marco | Resultado | Dependências / gate |
|---|---|---|
| M0 | Prévia técnica nativa | CI verde, lockfile, bundle Android/iOS, smoke test físico |
| M1 | Fundação (semanas 1–2) | Identidade, ambientes, modelo de dados, autenticação, privacidade e perfil/idade |
| M2 | Conteúdo (semanas 2–4) | Catálogo, player nativo, curadoria, painel, lote em rascunho, mídia aprovada |
| M3 | Complementares (semanas 4–5) | Ajuda/Débora, brinquedos, parceiros, consultoria |
| M4 | Piloto (semanas 5–7) | Aprovação clínica e de privacidade, grupo 10–15 responsáveis, feedback, correções e treinamento |
| M5 | Lançamento (semanas 7–8) | Aceite, assinatura, builds assinados, submissão, observabilidade e suporte |

A proposta previa piloto web. A intenção recente é antecipar o app nativo e preferir piloto mobile. Confirmar essa mudança com a cliente antes de comprometer entregas ou prazos; aprovação pelas lojas não é garantida.

## Backlog prioritário
| ID | Prioridade | Item | Estado |
|---|---|---|---|
| DEV-001 | P0 | Validar dependências, lockfile, typecheck, testes, Expo Doctor e bundles | Em teste: BUG-001 corrigido; CI #7 verde; lockfile versionado; validar CI com npm ci obrigatório |
| DEV-002 | P0 | Smoke Android/iOS e registro de evidências | Bloqueado: build assinado e aparelhos físicos |
| DEV-003 | P0 | Escolher backend, modelar permissões e ambientes | Aberto |
| DEV-004 | P0 | Privacidade, autorização de conteúdo e isolamento de dados | Aberto |
| DEV-005 | P1 | Autenticação, perfil e cálculo de idade | Aberto |
| DEV-006 | P1 | API catálogo, mídia e curadoria; painel profissional | Aberto |
| DEV-007 | P1 | Favoritos/diário sincronizados, estados offline e erros | Aberto |
| DEV-008 | P1 | Design final, acessibilidade e navegação | Aberto |
| DEV-009 | P1 | Questionário educativo aprovado e ajuda | Aberto |
| DEV-010 | P1 | Brinquedos/parcerias/consultoria com autorização | Aberto |
| DEV-011 | P1 | APK/TestFlight, piloto e feedback | Aberto |
| DEV-012 | P2 | Cobrança, restauração de compras e lançamento | Aberto |

Estados: Aberto → Em andamento → Em revisão → Em teste → Aguardando aceite → Concluído. Bloqueado é sinalizado com motivo. Nunca fechar tarefa apenas por commit. Para cada item: requisito, critério de aceite, dependência, PR, evidência, responsável e decisão. Prioridades propostas, ajustar em gestão.
