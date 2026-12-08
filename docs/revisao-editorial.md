# Revisão editorial e Gate OAB

Data: 08/12/2026. Escopo: versão entregue neste repositório.

## Origem dos dados

- HTML fornecido pelo usuário: `Dr. Glaidemir Resende _ Advocacia Criminal e Tribunal do Júri (1).html`.
- Dados preservados: nome, OAB/RJ 190.278, telefone (22) 99917-7067, endereço em Campos dos Goytacazes, atuação no RJ, áreas, cursos e mentorias, formação declarada e disponibilidade do canal de atendimento.
- As três fotos foram extraídas das imagens JPEG incorporadas no HTML. A autorização de reutilização foi dada pelo usuário no pedido.
- Referência de estrutura: https://www.fsaassociados.com.br/. Nenhum dado ou fotografia da advogada apresentada nesse site foi incorporado ao novo projeto.
- Norma oficial consultada: https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021 .

## Material final analisado

Textos e CTAs completos estão em `index.html`, que é a versão final destinada à publicação. Este é um projeto de site solicitado diretamente, sem vinculação a um ciclo operacional ou Central de Ações no Notion.

STATUS OAB: APROVADO

Resultado da revisão editorial automatizada deste material, sem equivaler a chancela da OAB ou verificação documental dos dados profissionais.

- Caráter informativo: áreas, forma de atendimento, formação e localização.
- Veracidade: fatos limitados ao material fornecido; não foram inventados depoimentos, resultados, prêmios ou tempo de atuação.
- Sobriedade: identidade visual própria; ausência de promessas, preços, descontos e comparação pública com concorrentes.
- Especialidade: uso de "atuação"; retirada da afirmação de "especialista". Formação mantida conforme fonte fornecida.
- Sigilo: nenhuma informação de cliente ou caso; formulário orienta não incluir detalhes sensíveis.
- CTA: contato e informações de atendimento, sem apelo a resultado ou estímulo ao litígio.
- Identificação: nome e inscrição profissional visíveis.
- Horário: canal de atendimento 24 horas, sem promessa de resposta imediata; presencial mediante agendamento.
- Privacidade: aviso explica WhatsApp, fontes externas, registros técnicos e ausência de armazenamento do formulário.

## Aprovação e implementação

O usuário solicitou expressamente recriar o site e publicar o código no GitHub para posterior implantação na Vercel. Essa autorização abrange a entrega desta versão. A implantação pública na Vercel fica a cargo do usuário, conforme o pedido.

## Conferência técnica

Build executado com sucesso: `node scripts/build.mjs`. Sintaxe de `app.js` e dos scripts Node conferida.

Verificação com Chrome e Playwright em 08/12/2026:

- Larguras: 1440, 1024, 900, 768, 640, 390 e 320 pixels; sem rolagem horizontal.
- As três fotos carregaram corretamente.
- Menu móvel, navegação por âncoras e seleção de assunto aprovados.
- Perguntas frequentes e aviso de privacidade funcionais; fechamento por Escape aprovado.
- Formulário exige nome e ciência de privacidade. Link externo interceptado no teste: número e texto corretos, sem enviar mensagem real.
- Nenhum erro JavaScript detectado; preferência por movimento reduzido respeitada.
- Capturas desktop e celular inspecionadas visualmente. Evidências locais em `artifacts/`, ignoradas no Git.

Limite: os testes não verificam titularidade do telefone, disponibilidade do atendimento, fluxo real de envio no WhatsApp ou implantação pública na Vercel.
