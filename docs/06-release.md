# Distribuição, entrega e operação

## Fluxo
Branch de tarefa -> PR -> CI -> revisão -> homologação -> aceite -> versão assinada -> distribuição. main não deve ser alterada sem gates e autorização de publicação aplicável. Web demo na raiz preservada. Usar versionamento semântico, changelog e commit/tag por entrega.

## Android
Configuração EAS preview existente para APK interno. Verificar dependências, package ID, conta EAS, assinatura e instalação em dispositivo. Para Play, gerar AAB de store beta, configurar Play Console, política de privacidade, declaração de dados, classificação etária e requisitos de testes aplicáveis à conta.

## iOS
Teste local com Expo Go compatível ou development build, distribuição interna com dispositivos registrados ou TestFlight para beta. Apple Developer/App Store Connect, bundle ID, assinatura, privacy labels e revisão quando aplicável. Confirmar as regras atuais das lojas antes de cada submissão. Contas de lojas e recebimento em nome da cliente conforme proposta; não criar contas, contratar ou pagar sem autorização.

## Checklist de entrega
Versão/commit; build reproduzível; CI verde; evidência Android/iOS; changelog; aprovação conteúdo e privacidade; contas e credenciais em canal seguro; aceite; manual de administração; treinamento; procedimento de suporte; backups e rollback. Não divulgar APK/TestFlight como disponível até obter link válido.

## Operação
Registrar incidentes e responsáveis; priorizar perda de dados, segurança e indisponibilidade. Monitorar erros, disponibilidade, custos e capacidade da mídia sem dados pessoais em logs. Mudanças em produção passam por revisão, homologação e rollback. Definir limites de manutenção em documento comercial privado. Não garantir prazos de revisão das lojas.

## Evidências de desenvolvimento 0.1.1
CI pode gerar APK debug não autônomo (Metro) e compilar iOS para simulador sem assinatura. Não confundir com APK preview autônomo ou IPA para aparelho. EAS preview/storeBeta permanece para distribuição controlada, sem submissão automática. Validar conta, identificadores, credenciais e custos antes de iniciar EAS.
