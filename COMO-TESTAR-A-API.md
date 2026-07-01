# Como testar a API — Emendas de Maciel

Este guia explica como usar a collection do Postman para testar a API
enquanto o time desenvolve. Leia em conjunto com o `README.md` do
boilerplate (mapa de rotas e regras de negócio) e o
`orientacoes-para-os-times.md` (divisão do trabalho).

---

## 1. Arquivos (pasta json-postman)

- `emendas-maciel-api.postman_collection.json` — todas as requests da API,
  organizadas por módulo (46 requests em 12 pastas).
- `emendas-maciel-api.postman_environment.json` — variáveis de ambiente
  (URL base, tokens, IDs usados entre requests).

---

## 2. Importando no Postman

1. Abra o Postman.
2. **File → Import** (ou botão "Import" no canto superior esquerdo).
3. Arraste os dois arquivos `.json` de uma vez, ou importe um de cada vez.
4. No canto superior direito, selecione o environment **"Emendas de Maciel
   - Local"** no seletor de environments (ele fica desativado por padrão
   até você importar e selecionar).

Se a API estiver rodando em outra porta ou host, edite a variável
`baseUrl` no environment (padrão: `http://localhost:3000`).

---

## 3. Antes de começar: suba a API

```bash
npm install
npm run db:create
npm run migrate
npm run seed
npm run dev
```

O que cada comando faz:

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências do projeto (`node_modules`) |
| `npm run db:create` | Cria o banco de dados **vazio** (schema) no servidor MariaDB configurado no `.env`. Não cria nenhuma tabela ainda. |
| `npm run migrate` | Roda o `sequelize-cli db:migrate`, que executa **todas as 19 migrations** de `/migrations`, em ordem, dentro do banco criado no passo anterior. É esse comando que efetivamente cria as tabelas (`users`, `products`, `orders` etc.) |
| `npm run seed` | Roda os seeders de `/seeders`, populando o banco com o usuário admin e as categorias iniciais |
| `npm run dev` | Sobe o servidor Express com reload automático |

### Como confirmar que as migrations rodaram

```bash
npm run migrate:status
```

Isso lista as 19 migrations com `up` (já executada) ou `down` (pendente).
Se algo deu errado no `npm run migrate` e o comando parou no meio, esse
`status` mostra exatamente até onde chegou.

Você também pode confirmar direto no banco, se tiver acesso ao cliente
MariaDB/MySQL:

```sql
USE emendas_maciel_dev; -- ou o nome que você definiu em DB_NAME
SHOW TABLES;
```

Deve listar as 19 tabelas do projeto (`users`, `refresh_tokens`, `stores`,
`categories`, `products`, `product_images`, `product_categories`, `carts`,
`cart_items`, `orders`, `order_items`, `stock_movements`,
`notifications`, `posts`, `tags`, `post_tags`, `reviews`,
`contact_messages`, `password_resets`) mais a tabela interna do
`sequelize-cli` que guarda o histórico de migrations já rodadas
(`SequelizeMeta`).

### Erros comuns ao rodar `npm run migrate`

- **`ER_BAD_DB_ERROR: Unknown database`** → o `npm run db:create` não foi
  executado antes (ou falhou), ou o `DB_NAME` do `.env` não bate com o
  banco que existe no servidor.
- **`ER_ACCESS_DENIED_ERROR`** → usuário/senha do `.env` errados, ou o
  usuário não tem permissão sobre esse banco.
- **`ECONNREFUSED`** → o MariaDB não está rodando, ou `DB_HOST`/`DB_PORT`
  do `.env` estão apontando para o lugar errado.
- **Migration para no meio (erro em uma tabela específica)** → rode
  `npm run migrate:status` para ver qual foi a última a rodar com
  sucesso, corrija o arquivo da migration seguinte e rode `npm run
  migrate` de novo — o `sequelize-cli` só executa as que ainda estão
  pendentes, não repete as que já rodaram.

Depois de confirmar que as 19 tabelas existem, rode `npm run seed` e só
então `npm run dev`. Confirme que a API está no ar com a request
**Infra → Health check** — deve responder `{ "status": "ok" }`.

---

## 4. Como a collection guarda tokens e IDs automaticamente

Várias requests têm um script na aba **Tests** que roda depois da
resposta e salva dados automaticamente no environment, por exemplo:

- **Auth → Login** salva `accessToken`, `refreshToken` e `userId`.
- **Stores → Criar loja** salva `storeId`.
- **Products → Criar produto** salva `productId`.
- **Cart → Adicionar item** salva `cartItemId`.
- **Orders → Criar pedido** salva `orderId`.

Isso significa que, depois de rodar uma request de criação, as requests
seguintes que dependem daquele ID (ex: `PATCH /products/:id`) já
encontram o valor certo automaticamente — você não precisa copiar e colar
IDs manualmente entre uma request e outra.

As requests que exigem login usam o header:
```
Authorization: Bearer {{accessToken}}
```
Esse valor já vem preenchido sozinho depois que você roda **Login**.

---

## 5. Fluxo de teste recomendado (ponta a ponta)

Siga esta ordem na primeira vez que for testar o fluxo completo do zero:

1. **Auth → Registrar cliente** — cria um usuário `customer`.
2. **Auth → Login** — autentica com o usuário criado (salva os tokens).
3. **Stores → Criar loja** — transforma esse usuário em `artisan` e cria a
   loja dele (salva `storeId`).
4. **Categories → Criar categoria (admin)** — ⚠️ requer um usuário admin
   logado (rode **Auth → Login (admin do seeder)** antes desta, para
   trocar o `accessToken` ativo para o do admin).
5. **Auth → Login** novamente com o usuário artesão (o token do admin
   sobrescreveu o do artesão no passo 4 — o environment guarda só um
   token por vez).
6. **Products → Criar produto (artisan)** — usa o `storeId` e
   `categoryId` salvos.
7. **Auth → Registrar cliente** de novo, com outro e-mail, para simular um
   comprador diferente do artesão, e depois **Auth → Login** com ele.
8. **Cart → Adicionar item ao carrinho** — usa o `productId` salvo.
9. **Orders → Criar pedido** — converte o carrinho em pedido (salva
   `orderId`). Confirme no banco que o estoque do produto foi decrementado
   e que uma notificação foi criada para o artesão.
10. **Notifications → Listar minhas notificações** — logado como o
    artesão, confirme que a notificação do pedido apareceu.
11. **Orders → Atualizar status (artisan/admin)** — logado como artesão,
    avance o pedido (ex: para `shipped`).
12. **Reviews → Avaliar produto comprado** — logado como o comprador,
    usando o `orderItemId` do pedido (copie manualmente do retorno de
    **Orders → Detalhe de um pedido**, pois a collection não salva esse ID
    automaticamente).

> 💡 Como o environment guarda **um único** `accessToken` por vez, ao
> alternar entre usuários (admin, artesão, cliente) você precisa rodar
> **Auth → Login** de novo com o usuário certo antes de continuar o
> fluxo. Isso é proposital: simula exatamente como um frontend real
> funcionaria.

---

## 6. Testando um módulo isolado (sem rodar o fluxo todo)

Você não precisa repetir o fluxo completo toda vez. Para testar só o
módulo em que está trabalhando:

1. Rode **Auth → Login (admin do seeder)** ou **Auth → Login** com um
   usuário de teste que você já tenha criado antes — os tokens ficam
   salvos no environment entre as sessões do Postman.
2. Se o módulo depende de um ID que você ainda não tem (ex: testar
   `PATCH /products/:id` sem ter criado um produto na sessão atual), edite
   manualmente o valor da variável no environment (ícone de olho no canto
   superior direito do Postman → editar).
3. Rode a request isolada.

---

## 7. Testando os casos de erro (não só o caminho feliz)

Um módulo só está pronto quando os casos de erro também se comportam
corretamente. Vale testar manualmente, além do fluxo de sucesso:

- Chamar uma rota protegida **sem token** (remova o header Authorization
  temporariamente) → deve retornar `401`.
- Chamar uma rota restrita a `admin` logado como `customer` → deve
  retornar `403`.
- Editar/remover um produto de uma loja que **não é sua** → deve retornar
  `403`.
- Criar um pedido com quantidade maior que o estoque disponível → deve
  retornar `422` e **não** alterar o estoque (confira no banco).
- Avaliar (`POST /reviews`) um `orderItemId` que você não comprou → deve
  retornar erro, não `201`.
- Enviar body inválido (ex: e-mail sem `@`, senha com menos de 8
  caracteres) → deve retornar `422` com `details` do
  `express-validator`.

---

## 8. Checando o padrão de resposta

Toda resposta de sucesso deve ter o formato:
```json
{ "success": true, "data": { } }
```
Toda resposta de erro:
```json
{ "success": false, "error": { "message": "...", "details": [] } }
```
Se uma request retornar algo fora desse padrão, é sinal de que o
controller está devolvendo erro direto (`res.status().json()`) em vez de
lançar `ApiError` — ver seção 11 do `README.md`.

---

## 9. Dúvidas comuns

**"Minha request de rota nova (ex: `/users`) retorna 501."**
Normal — os módulos além de `auth` começam retornando
`501 Not Implemented` até o time implementar o controller. Assim que a
rota for implementada, a mesma request da collection já vai funcionar
sem precisar editar nada.

**"O accessToken expirou (401 depois de 15 minutos)."**
Rode **Auth → Refresh token** — ele usa o `refreshToken` salvo e gera um
par novo automaticamente. Se o refresh também tiver expirado (30 dias) ou
tiver sido revogado, rode **Auth → Login** de novo.

**"Quero resetar tudo e testar do zero."**
```bash
npm run migrate:undo:all
npm run migrate
npm run seed
```
`migrate:undo:all` desfaz as 19 migrations na ordem inversa (apaga todas
as tabelas, uma por uma). Em seguida, `migrate` recria as tabelas vazias
e `seed` popula de novo com o admin e as categorias iniciais. É diferente
de `npm run db:drop` + `npm run db:create`: aquele apaga e recria o banco
inteiro (schema), este aqui apaga e recria só as tabelas dentro do banco
que já existe — no dia a dia, `migrate:undo:all` é o suficiente e mais
rápido.
