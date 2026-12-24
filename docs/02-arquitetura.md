# Arquitetura e decisões

## Estado atual
- Raiz: protótipo HTML estático, publicado na Vercel. Persistência de demonstração via localStorage.
- mobile/: React Native/Expo/TypeScript, configuração EAS, componentes nativos, catálogo demonstrativo e AsyncStorage.
- PR #1: ramo feat/passinhos-native-expo, draft, sem merge ou APK validado. Dependências e compatibilidade devem ser verificadas via npm, Expo Doctor e CI; não assumir aprovação.
- Nenhum backend real, autenticação, sincronização, vídeo real ou cobrança nesta versão.

## Arquitetura-alvo (proposta, não implementada)
App responsável (Android/iOS) -> API autenticada -> serviços de negócio, banco relacional e armazenamento privado de mídias.
Painel profissional web -> mesma API, com papéis e permissões específicas. Separar ambientes local, homologação e produção, contas/segredos e dados. Evitar duplicar regras entre app e painel; validação definitiva no servidor. Persistência local deve ser minimizada; nunca armazenar tokens sensíveis em AsyncStorage.

## Modelo conceitual
- responsáveis, perfis infantis, relação de titularidade;
- atividades, revisões, faixa etária, status editorial, mídia e direitos;
- rotina por idade/data, até 3 atividades, itens ordenados;
- favoritos e registros vinculados ao perfil; unicidade perfil+atividade+data;
- questionário versionado, regras educativas aprovadas, respostas somente se necessidade e base legal definidas;
- brinquedos, parceiros, consultoria, assinaturas e eventos de pagamento idempotentes;
- trilha administrativa sem expor dados privados.

## Decisões
ADR-001: mobile nativo com Expo, sem WebView. Status: adotada.
ADR-002: preservar site e painel web durante migração. Status: adotada.
ADR-003: backend gerenciado e banco relacional são candidatos, fornecedor ainda não escolhido. Comparar custo, segurança, residência/transferência de dados, mídia, recuperação e portabilidade antes de decidir.
ADR-004: billing digital conforme regras de cada loja; nenhuma cobrança no piloto. Status: diretriz.
ADR-005: identificadores de pacote, arquitetura definitiva, biblioteca de navegação e estratégia de mídia dependem de validação técnica.

## Organização incremental (0.1.1)
- `src/App.tsx`: composição, navegação e estado demonstrativo.
- `src/components.tsx`: controles e componentes de apresentação reutilizáveis.
- `src/theme.ts`: tokens e estilos compartilhados.
- `src/model.ts`: regras puras, calendário, registros e validação de persistência; sem dependência nativa.
- Próximo passo: separar telas e hook de persistência quando os fluxos forem validados. Não introduzir router/backend nesta correção de fundação.
