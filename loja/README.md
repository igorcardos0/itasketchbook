# Loja Itá Sketchbook

Next.js 16 (App Router). O carrinho fica no navegador do cliente e cada pedido vai para o ateliê por WhatsApp e, opcionalmente, para um webhook. Produtos, preços e fotos são editados no painel `/admin`.

## Rodar

```
npm install
npm run dev -- -p 3001
```

## Fluxo

1. `/loja/[slug]`: o cliente escolhe tamanho, papel, capa e acabamento. O preço atualiza ao vivo.
2. `/carrinho` e `/checkout`: dados, retirada em Salto ou envio.
3. `POST /api/pedido`: valida tudo e **recalcula o preço no servidor** a partir do catálogo (o navegador nunca define o valor). Gera o código `ITA-XXXXXXX` e o Pix "copia e cola" com o valor exato.
4. `/pedido`: QR Code, código Pix e botão para avisar no WhatsApp.
5. `/encomenda`: pedido de orçamento sob medida, enviado já preenchido para o WhatsApp.

## Painel do ateliê (`/admin`)

Login por e-mail e senha (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SECRET` em `.env.local`). No painel dá para:

- alterar o preço de cada produto na própria lista;
- criar e editar produtos (nome, foto, descrição, grupos de opções como tamanho/papel/capa, valor a mais por opção);
- publicar ou tirar do ar (rascunho), e excluir;
- ligar "preços reais" para tirar a faixa de demonstração da loja.

**Onde os dados ficam:**
- No computador: `data/catalog.json` e `public/uploads/` (ignorados pelo git).
- Na Vercel o disco é só de leitura, então é **obrigatório** criar um Blob (Vercel > Storage > Blob) e definir `BLOB_READ_WRITE_TOKEN`. Sem isso o painel avisa e não salva. Com Blob, uma edição pode levar até 1 minuto para aparecer na loja (cache da CDN).
- O Blob guarda a foto e o catálogo como arquivos públicos. Não coloque nenhum dado sensível no catálogo.

**Segurança:** a sessão é um cookie assinado (httpOnly, 7 dias); o `proxy.ts` barra `/admin`, e cada página e ação do painel confere o login de novo. Há limite de 5 tentativas por 15 minutos (por IP, na memória do servidor: em hospedagem serverless é um freio, não uma garantia). Fotos: só JPG/PNG/WebP de até 4 MB, conferidas pelo conteúdo do arquivo. SVG não é aceito.

## Antes de publicar

- [ ] Lázaro lançar os preços, tamanhos e capas reais pelo painel e ligar "preços reais".
- [ ] Criar o Blob na Vercel e cadastrar `BLOB_READ_WRITE_TOKEN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` (longa e única) e `ADMIN_SECRET`.
- [ ] Cadastrar `NEXT_PUBLIC_WHATSAPP` e `PIX_KEY` (ver `.env.example`).
- [ ] Trocar `public/img/*` pelas fotos originais (hoje são recortes de baixa resolução do Instagram).
- [ ] Decidir como receber os pedidos de forma organizada (`ORDERS_WEBHOOK_URL` para uma planilha).

## Não faz (ainda)

- **Cartão de crédito:** precisa de conta num gateway (Mercado Pago, Stripe). O ponto de encaixe é o `POST /api/pedido`.
- **Confirmação automática de Pix:** hoje o Lázaro confirma o pagamento manualmente.
- **Cálculo de frete:** o envio é combinado por WhatsApp.
- **Estoque e painel de pedidos:** o painel cuida do catálogo, não dos pedidos. Eles chegam pelo WhatsApp ou pelo webhook.
- **Excluir produto não apaga a foto antiga** do armazenamento.
