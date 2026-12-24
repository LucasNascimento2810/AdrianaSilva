# Produto e requisitos

Objetivo: aplicativo de atividades motoras educativas para responsáveis por bebês de 0–18 meses, com conteúdo autoral revisado por profissional. Aplicativo móvel React Native para Android/iOS; painel profissional web separado. A identidade ainda é provisória.

| ID | Requisito | Critério de aceite | Estado inicial |
|---|---|---|---|
| REQ-01 | Cadastro/autenticação e perfil infantil | Acesso autenticado; responsável controla seu perfil; idade válida; isolamento entre contas | Pendente; seletor fictício local |
| REQ-02 | Catálogo por idade | Só retornar/mostrar atividades publicadas e elegíveis para a idade; 0–18 meses; sem bypass por URL/API | Parcial: filtro local |
| REQ-03 | Detalhes, imagem, vídeo, duração, materiais e passos | Exibir mídia autorizada, controles de vídeo, instruções aprovadas; estados de carregamento/falha | Parcial: texto e placeholder |
| REQ-04 | Rotina diária e semanal | 1–3 propostas curadas por dia; leitura de dias futuros; não registrar dia futuro | Parcial: rotina automática local |
| REQ-05 | Favoritos e diário | Registrar uma atividade por dia sem duplicidade, consultar histórico e observações, persistir e sincronizar por perfil | Parcial: favoritos/histórico locais |
| REQ-06 | Painel profissional | Criar/editar/revisar/publicar atividades, organizar mídias, programar rotina, importar lote como rascunho; treinar profissional | Apenas demo web |
| REQ-07 | Brinquedos, parceiros e consultoria | Vitrine por idade, links válidos e identificados; encaminhamento aprovado; nenhum agendamento fictício tratado como real | Simulação |
| REQ-08 | Débora e ajuda | Ajuda acessível; perguntas adequadas à idade e respostas por regras educativas aprovadas, sem diagnóstico | Simulação |
| REQ-09 | Piloto e assinatura | Piloto gratuito e controlado; pagamento somente após validação e regras das lojas; restaurar compras e tratar cancelamento | Pendente |
| REQ-10 | Android/iOS | Build assinado, testes físicos, publicação e submissão após aceite | Pendente |
| REQ-11 | Privacidade e proteção | Autorização no servidor, minimização, exclusão/retificação, controle de mídias e validação de privacidade | Pendente |

## Fora do escopo inicial
IA conversacional avançada, avaliação clínica por vídeo, diagnóstico e acompanhamento individual contínuo dependem de escopo, orçamento e validação separados. Não atribuir capacidades clínicas ao protótipo.

## Aprovação de conteúdo
Cada atividade deve ter faixa etária, instruções, duração, materiais, orientação de segurança, mídia autorizada e versão de revisão. Somente a profissional aprova publicação. Rascunhos não são entregues às famílias. Não inventar metodologia clínica, links, parceiros ou preço final.

## Critérios de entrega
Requisitos contratados rastreados, demonstração com dados fictícios, gates de qualidade/segurança atendidos, aceite da cliente registrado e instruções de uso. Alterações de escopo exigem análise de impacto e aceite, sem alterar o contrato implicitamente.
