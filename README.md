# Dr. Glaidemir Resende — Advocacia

Site institucional em português, responsivo, com identidade azul profundo e cobre. HTML, CSS e JavaScript sem dependências de produção. Fotos extraídas do HTML fornecido pelo cliente, não do escritório usado como referência.

## Publicar na Vercel

1. Acesse https://vercel.com/new e importe o repositório `fabricioly301-svg/lovable`.
2. Selecione a branch `main` e mantenha a pasta raiz `./`.
3. As configurações vêm de `vercel.json`: framework **Other**, build `node scripts/build.mjs`, saída `dist`.
4. Clique em **Deploy**. Não são necessárias variáveis de ambiente ou banco de dados.
5. Conecte o domínio desejado em **Settings > Domains**. Após definir o domínio, acrescente canonical, og:url e imagem social com URLs absolutas ao HTML; eles foram omitidos para não inventar um endereço público.

## Rodar localmente

Requer Node.js 22 ou superior. Não é necessário instalar pacotes.

```sh
node scripts/build.mjs
node scripts/serve.mjs
```

Abra http://127.0.0.1:4173. Encerre com Ctrl+C.

## Conteúdo e edição

- `index.html`: textos, telefone, endereço, perguntas e dados estruturados.
- `styles.css`: paleta, tipografia e layouts responsivos.
- `app.js`: menu, seleção de assunto, aviso de privacidade e mensagem no WhatsApp.
- `assets/`: três fotografias originais e favicon vetorial.
- `docs/revisao-editorial.md`: fontes e revisão do conteúdo.

Contato: `+55 22 99917-7067`. O formulário apenas prepara a mensagem em uma nova aba do WhatsApp, sem backend, armazenamento local ou envio automático. O usuário revisa e envia na plataforma externa. O site usa Google Fonts e não usa ferramentas de analytics. As fontes têm alternativas locais de sistema caso a rede esteja indisponível.

O canal de contato 24 horas foi mantido do material fornecido; não representa promessa de resposta imediata. Dados profissionais e formação foram transcritos do HTML fornecido, sem verificação documental independente. Não foram acrescentados casos, resultados, depoimentos, números de experiência ou títulos de especialista.

## Fluxo de atualização

Edite os arquivos e envie um commit à branch `main`. Após importar o repositório na Vercel, novos commits poderão gerar novas publicações conforme as configurações do projeto.
