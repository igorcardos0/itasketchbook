# Loja Itá Sketchbook

Next.js 16 (App Router). Sem banco de dados: o carrinho fica no navegador do cliente e cada pedido vai para o ateliê por WhatsApp e, opcionalmente, para um webhook.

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

## Antes de publicar

- [ ] Lázaro confirmar preços, tamanhos, capas e prazo, e editar `src/lib/catalog.ts` (`PRICES_CONFIRMED = true`).
- [ ] Cadastrar `NEXT_PUBLIC_WHATSAPP` e `PIX_KEY` (ver `.env.example`).
- [ ] Trocar `public/img/*` pelas fotos originais (hoje são recortes de baixa resolução do Instagram).
- [ ] Decidir como receber os pedidos de forma organizada (`ORDERS_WEBHOOK_URL` para uma planilha).

## Não faz (ainda)

- **Cartão de crédito:** precisa de conta num gateway (Mercado Pago, Stripe). O ponto de encaixe é o `POST /api/pedido`.
- **Confirmação automática de Pix:** hoje o Lázaro confirma o pagamento manualmente.
- **Cálculo de frete:** o envio é combinado por WhatsApp.
- **Estoque e painel de pedidos.**
