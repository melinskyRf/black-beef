# Black Beef

Cardápio digital de hamburgueria com combos, galeria e avaliações.

## Como explorar

Explore os destaques, compare os combos com os itens avulsos e use a seção de contato para localizar a hamburgueria.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/components/MenuSection.tsx`](src/components/MenuSection.tsx)
- [Dependências e comandos](package.json)

Ao alterar preços, revise também CombosSection e HighlightsSection. Confira horários e links de atendimento no celular.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
