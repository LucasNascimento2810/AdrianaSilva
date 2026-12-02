# Roadmap e backlog

Plano de engenharia baseado nas fases propostas; datas e início formal dependem do contrato e disponibilidade de materiais. Antecipar desenvolvimento mobile não altera unilateralmente os marcos comerciais.

| Marco | Resultado | Dependências / gate |
|---|---|---|
| M0 | Prévia técnica nativa (em aberto) | CI e compilações nativas validadas; falta homologação física Android/iOS ([DEV-002](https://github.com/LucasNascimento2810/AdrianaSilva/issues/3)) |
| M1 | Fundação (semanas 1–2) | Identidade, ambientes, modelo de dados, autenticação, privacidade e perfil/idade |
| M2 | Conteúdo (semanas 2–4) | Catálogo, player nativo, curadoria, painel, lote em rascunho, mídia aprovada |
| M3 | Complementares (semanas 4–5) | Ajuda/Débora, brinquedos, parceiros, consultoria |
| M4 | Piloto (semanas 5–7) | Aprovação clínica e de privacidade, grupo 10–15 responsáveis, feedback, correções e treinamento |
| M5 | Lançamento (semanas 7–8) | Aceite, assinatura, builds assinados, submissão, observabilidade e suporte |

A proposta previa piloto web. A intenção recente é antecipar o app nativo e preferir piloto mobile. Confirmar essa mudança com a cliente antes de comprometer entregas ou prazos; aprovação pelas lojas não é garantida.

## Backlog prioritário
| ID | Prioridade | Item | Estado |
|---|---|---|---|
| DEV-001 | P0 | Validar dependências, lockfile, typecheck, testes, Expo Doctor e bundles | Concluído em 02/12/2026: v0.1.1, [CI #8](https://github.com/LucasNascimento2810/AdrianaSilva/actions/runs/46772436889), commit `537f6f2`, verify + Android debug + iOS simulador sem assinatura |
| DEV-002 | P0 | Smoke Android/iOS e registro de evidências | Aberto: confirmar aparelhos, responsáveis e instalação interna Android/iOS ([DEV-002](https://github.com/LucasNascimento2810/AdrianaSilva/issues/3)) |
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

| SEC-05.1 | P1 | Tratar três ocorrências moderadas de dependências antes do lançamento | Aberto: [SEC-05.1](https://github.com/LucasNascimento2810/AdrianaSilva/issues/2) |

Estados: Aberto → Em andamento → Em revisão → Em teste → Aguardando aceite → Concluído. Bloqueado é sinalizado com motivo. Nunca fechar tarefa apenas por commit. Para cada item: requisito, critério de aceite, dependência, PR, evidência, responsável e decisão. Prioridades propostas, ajustar em gestão.
