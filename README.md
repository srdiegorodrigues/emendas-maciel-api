# Emendas de Maciel — API REST (Boilerplate para desenvolvimento)

> Plataforma de divulgação e vendas de produtos artesanais da comunidade de
> Maciel, em Ouro Preto (MG), parte do projeto **Ouro Preto Produtos de
> Origem**. Este repositório contém **apenas o backend**: uma API REST
> desacoplada, que pode ser consumida por qualquer frontend (React, Vue,
> mobile, etc.) de forma independente.

Este documento é a fonte de verdade do projeto. Leia inteiro antes de
começar a codar — ele explica o que o sistema deve fazer, como o projeto
está organizado, o que já vem pronto, o que falta implementar e todos os
comandos necessários para rodar tudo localmente.

---

## Índice

1. [Objetivo do projeto](#1-objetivo-do-projeto)
2. [O que este boilerplate já traz pronto](#2-o-que-este-boilerplate-já-traz-pronto)
3. [O que falta implementar](#3-o-que-falta-implementar)
4. [Stack tecnológica](#4-stack-tecnológica)
5. [Arquitetura em camadas](#5-arquitetura-em-camadas)
6. [Modelo de dados (entidades e relacionamentos)](#6-modelo-de-dados-entidades-e-relacionamentos)
7. [Papéis de usuário (RBAC)](#7-papéis-de-usuário-rbac)
8. [Regras de negócio por módulo](#8-regras-de-negócio-por-módulo)
9. [Mapa de rotas da API](#9-mapa-de-rotas-da-api)
10. [Segurança](#10-segurança)
11. [Padrão de resposta da API](#11-padrão-de-resposta-da-api)
12. [Como rodar o projeto localmente](#12-como-rodar-o-projeto-localmente)
13. [Comandos disponíveis](#13-comandos-disponíveis)
14. [Como criar uma nova migration/model/módulo](#14-como-criar-uma-nova-migrationmodelmódulo)
15. [Roteiro sugerido de implementação](#15-roteiro-sugerido-de-implementação)
16. [Fora de escopo no MVP](#16-fora-de-escopo-no-mvp)
17. [Convenções de código](#17-convenções-de-código)

---

## 1. Objetivo do projeto

Construir uma **API REST completa e segura** que sustente um site de
divulgação e vendas de produtos artesanais, permitindo que:

- Qualquer visitante conheça a comunidade de Maciel, veja o catálogo de
  produtos, leia o blog e envie mensagens de contato.
- Um **artesão** (usuário `artisan`) cadastre sua própria loja (uma loja por
  artesão no MVP), publique produtos com fotos, descrição e preço, e receba
  notificações de novos pedidos.
- Um **cliente** (usuário `customer`) crie conta, monte um carrinho, faça
  pedidos, acompanhe o status e avalie produtos comprados.
- Um **administrador** (usuário `admin`) modere categorias, posts do blog,
  mensagens de contato e tenha visão geral da plataforma.

O frontend (site) **não faz parte deste repositório**. Esta API deve
funcionar de forma completamente independente, respondendo em JSON, para
que qualquer time de frontend possa consumi-la.

Funcionalidades do site que esta API sustenta:

| Página do site      | O que a API precisa fornecer                                   |
|----------------------|------------------------------------------------------------------|
| Página Inicial       | Destaques de produtos, resumo da comunidade (via `/posts`, `/products`) |
| Produtos             | Catálogo com filtros, fotos, descrição, preço (`/products`)     |
| Sobre Nós            | Conteúdo estático ou via posts fixos do blog                    |
| Contato              | Formulário de contato (`/contact`)                               |
| Loja Online           | Carrinho + checkout + pedidos (`/cart`, `/orders`)                |
| Blog                  | Notícias e atualizações (`/posts`)                                |

> **Pagamento online:** no MVP atual, o checkout gera um pedido com status
> `pending`, mas **não há integração real com gateway de pagamento**
> (Mercado Pago / Stripe). Isso está deliberadamente fora de escopo — ver
> seção 16.

---

## 2. O que este boilerplate já traz pronto

Para você não perder tempo com decisões de infraestrutura que já foram
tomadas no planejamento do projeto, os itens abaixo **já vêm prontos e
funcionando**:

- ✅ Estrutura de pastas completa (`routes → controllers → services →
  repositories → models`).
- ✅ **19 migrations** completas, cobrindo todas as entidades do sistema
  (seção 6).
- ✅ **Todos os models Sequelize**, com colunas, tipos e `associate()`
  (relacionamentos) já configurados.
- ✅ Conexão com o banco (`src/config/database.js`), configuração de
  ambiente (`src/config/env.js`).
- ✅ Autenticação **completa e funcional**: registro, login, refresh token
  rotativo, logout (`/api/v1/auth/*`) — use este módulo como **modelo** para
  os demais.
- ✅ Middlewares prontos: `authenticate` (JWT), `authorize` (RBAC),
  `validate` (express-validator), `upload` (Multer), tratamento de erro
  global.
- ✅ Utilitários prontos: hash de senha (bcryptjs), hash de token (SHA-256),
  emissão/verificação de JWT, gerador de segredos, logger (Winston),
  `ApiError` para erros padronizados.
- ✅ Seeder inicial (usuário admin + categorias base do desafio).

---

## 3. O que falta implementar

Os módulos abaixo estão **com rota, estrutura de arquivo e comentários já
criados**, mas a lógica em si (controller/service/repository) precisa ser
implementada pela equipe, seguindo exatamente o padrão do módulo `auth`:

- `users` — perfil do usuário, listagem administrativa
- `stores` — criação/edição de loja, promoção de `customer` para `artisan`
- `categories` — CRUD de categorias
- `products` — CRUD de produtos, upload de imagens, associação N:M com
  categorias
- `cart` — carrinho de compras
- `orders` — criação de pedido a partir do carrinho, controle de estoque,
  mudança de status, cancelamento
- `reviews` — avaliação de produtos comprados
- `posts` — CRUD do blog
- `contact` — formulário de contato
- `notifications` — notificações do artesão

Cada arquivo de rota (`src/routes/*.routes.js`) já lista, em comentário, os
endpoints esperados, o método HTTP e quem pode acessar (RBAC). Isso também
está detalhado na seção 9 deste README.

---

## 4. Stack tecnológica

| Camada          | Tecnologia                                  |
|------------------|----------------------------------------------|
| Runtime          | Node.js 22.x                                  |
| Framework HTTP   | Express 4                                      |
| ORM              | Sequelize 6                                    |
| Banco de dados   | MariaDB (compatível com MySQL)                 |
| Autenticação     | JWT (access token curto + refresh token rotativo) |
| Hash de senha    | bcryptjs                                        |
| Segurança HTTP   | Helmet, CORS, express-rate-limit                |
| Upload de arquivos | Multer                                       |
| Logs             | Winston                                        |
| Validação        | express-validator                              |

---

## 5. Arquitetura em camadas

```
Requisição HTTP
   │
   ▼
routes/          → define o endpoint, aplica middlewares (auth, validação)
   │
   ▼
controllers/      → lê req, chama o service, monta a resposta HTTP
   │
   ▼
services/         → regra de negócio (o "cérebro" da aplicação)
   │
   ▼
repositories/      → única camada que fala com o Sequelize/banco
   │
   ▼
models/            → definição das tabelas e relacionamentos
```

**Regra de ouro:** cada camada só pode chamar a camada imediatamente
abaixo dela. Um controller nunca deve importar um model diretamente; ele
passa sempre pelo service. Isso mantém o código testável e fácil de
manter. O módulo `auth` (`src/controllers/auth.controller.js` →
`src/services/auth.service.js` → `src/repositories/user.repository.js`) é
o exemplo de referência — copie esse padrão para os demais módulos.

---

## 6. Modelo de dados (entidades e relacionamentos)

Todas as tabelas abaixo já existem como migrations em `/migrations` e como
models em `/src/models`.

| # | Tabela              | Descrição                                                        |
|---|----------------------|--------------------------------------------------------------------|
| 1 | `users`              | Contas de todos os papéis (admin, artisan, customer). Endereço embutido. |
| 2 | `refresh_tokens`     | Tokens de sessão (rotação, revogação, auditoria)                   |
| 3 | `stores`             | Loja do artesão. 1 loja por usuário (`user_id` é `unique`). Endereço embutido. |
| 4 | `categories`         | Categorias de produtos (ex: Bolsas, Aventais)                      |
| 5 | `products`           | Produtos à venda, sempre vinculados a uma `store`                  |
| 6 | `product_images`     | Fotos de um produto (1:N)                                          |
| 7 | `product_categories` | Pivot **N:M** entre produtos e categorias                          |
| 8 | `carts`              | Carrinho aberto de um cliente (1 por usuário)                      |
| 9 | `cart_items`         | Itens dentro do carrinho, com snapshot do preço                    |
|10 | `orders`             | Pedido feito a partir do carrinho, com snapshot do endereço         |
|11 | `order_items`        | Itens de um pedido, com snapshot de nome/preço do produto           |
|12 | `stock_movements`    | Log de auditoria de toda entrada/saída de estoque                  |
|13 | `notifications`      | Notificações no banco (ex: artesão avisado de novo pedido)          |
|14 | `posts`              | Posts do blog                                                       |
|15 | `tags`               | Tags do blog                                                       |
|16 | `post_tags`          | Pivot **N:M** entre posts e tags                                    |
|17 | `reviews`            | Avaliação de um produto — exige ter comprado (`order_item_id` único) |
|18 | `contact_messages`   | Mensagens do formulário de contato                                   |
|19 | `password_resets`    | Tokens de redefinição de senha (hash SHA-256, expiração de 1h)      |

**Relacionamentos principais:**

- `User 1—1 Store` (um artesão tem exatamente uma loja)
- `Store 1—N Product`
- `Product N—M Category` (via `product_categories`)
- `Product 1—N ProductImage`
- `User 1—1 Cart`, `Cart 1—N CartItem`
- `User 1—N Order`, `Order 1—N OrderItem`
- `Product 1—N StockMovement` (histórico de estoque)
- `Post N—M Tag` (via `post_tags`)
- `OrderItem 1—1 Review` (só avalia quem comprou)

> **Por que endereço embutido em vez de uma tabela `addresses` separada?**
> Na primeira versão do plano havia uma entidade `Address` separada. Ao
> comparar com um projeto de referência (marketplace em Laravel), decidimos
> simplificar para o MVP: `users` e `stores` guardam seu próprio endereço em
> colunas próprias, e `orders` guarda um **snapshot** do endereço de entrega
> (para não ser afetado se o cliente editar o endereço depois de comprar).

---

## 7. Papéis de usuário (RBAC)

```
Visitante (sem conta)
   │  POST /auth/register
   ▼
customer  ──── POST /stores ────▶  artisan
   │
   ▼
 (promovido manualmente no banco, não há rota pública para isso)
admin
```

- **customer**: papel padrão de qualquer cadastro público. Pode comprar,
  avaliar produtos, gerenciar seu próprio carrinho e pedidos.
- **artisan**: um `customer` vira `artisan` automaticamente ao criar sua
  loja (`POST /stores`). Pode gerenciar produtos e pedidos da sua própria
  loja, e recebe notificações de novos pedidos.
- **admin**: não existe cadastro público para admin. O primeiro admin é
  criado via seeder (`npm run seed`); admins adicionais devem ser
  promovidos diretamente no banco ou por uma rota administrativa protegida.

O middleware `src/middlewares/rbac.middleware.js` (`authorize(...papéis)`)
implementa essa checagem. Sempre use `authenticate` **antes** de
`authorize` numa rota.

---

## 8. Regras de negócio por módulo

### Auth (referência, já implementado)
- Senhas com bcryptjs (12 rounds, configurável).
- Access token JWT de vida curta (15 min) + refresh token rotativo (30
  dias), ambos assinados com segredos diferentes.
- Refresh token é armazenado no banco **como hash SHA-256** (nunca em texto
  puro) e é revogado a cada uso (rotação). Reuso de um token já revogado é
  tratado como possível roubo de sessão e é rejeitado.

### Stores
- Um usuário só pode ter **uma loja**. A constraint `unique` em
  `stores.user_id` garante isso no banco — trate a violação como erro 409.
- Ao criar a loja com sucesso, atualize `users.role` para `artisan`.

### Products
- Sempre vinculado a uma `store` (nunca direto a um `user`).
- Só o dono da loja (ou admin) pode editar/remover um produto.
- Ao criar/editar, o array de `categoryIds` deve popular a tabela pivot
  `product_categories`.
- Produto só aparece nas rotas públicas quando `status = 'published'`.

### Cart & Orders — controle de estoque
Este é o ponto mais delicado do sistema. Ao criar um pedido a partir do
carrinho:

1. Abra uma **transação** do Sequelize (`sequelize.transaction`).
2. Para cada item do carrinho, **decremente** `products.stock_quantity`
   dentro da transação e crie uma linha em `stock_movements` (`type:
   'order_decrement'`, quantidade negativa).
3. Se o estoque de qualquer produto for insuficiente, **cancele a
   transação inteira** (nenhum produto deve ser decrementado
   parcialmente) e retorne erro 422.
4. Crie o pedido (`orders`) e os itens (`order_items`) com **snapshot** de
   nome e preço do produto (não referencie o preço atual do produto).
5. Ao **cancelar** um pedido (`PATCH /orders/:id/cancel`), reverta o
   estoque: incremente `products.stock_quantity` e registre um novo
   `stock_movements` (`type: 'order_cancel_increment'`), também dentro de
   uma transação.
6. Após criar o pedido com sucesso, crie uma linha em `notifications` para
   o dono da loja (`type: 'new_order'`).

### Reviews
- Um cliente só pode avaliar um `order_item` que **realmente comprou**
  (garanta isso checando `order_items.product_id` e `orders.user_id` antes
  de criar a review). A constraint `unique` em `reviews.order_item_id`
  impede duas avaliações para a mesma compra.

### Posts / Blog
- CRUD restrito a `admin`.
- Suporta tags via pivot `post_tags`.
- Um post só some no site público quando `status = 'published'`.

### Contact
- Rota pública, mas com rate limit mais restrito que o padrão (é um
  formulário aberto ao público, alvo comum de spam).

### Notifications
- Sempre geradas pelo backend (nunca por rota pública de escrita), como
  efeito colateral de outras ações (ex: novo pedido).
- O usuário só pode marcar como lida as próprias notificações.

---

## 9. Mapa de rotas da API

Prefixo padrão: **`/api/v1`** (configurável via `API_PREFIX` no `.env`).

### Auth (`/auth`) — pronto
| Método | Rota              | Acesso     |
|--------|-------------------|------------|
| POST   | `/auth/register`  | Público    |
| POST   | `/auth/login`     | Público    |
| POST   | `/auth/refresh`   | Público (requer refresh token válido) |
| POST   | `/auth/logout`    | Público (requer refresh token) |

### Usuários (`/users`) — a implementar
| Método | Rota                  | Acesso                 |
|--------|-----------------------|--------------------------|
| GET    | `/users/me`           | Autenticado              |
| PATCH  | `/users/me`           | Autenticado              |
| GET    | `/users`              | admin                    |
| PATCH  | `/users/:id/status`   | admin                    |

### Lojas (`/stores`) — a implementar
| Método | Rota            | Acesso                    |
|--------|------------------|-----------------------------|
| POST   | `/stores`        | Autenticado (customer → vira artisan) |
| GET    | `/stores`        | Público                     |
| GET    | `/stores/:slug`  | Público                     |
| PATCH  | `/stores/me`     | artisan (dono)               |

### Categorias (`/categories`) — a implementar
| Método | Rota               | Acesso |
|--------|--------------------|--------|
| GET    | `/categories`      | Público |
| POST   | `/categories`      | admin   |
| PATCH  | `/categories/:id`  | admin   |
| DELETE | `/categories/:id`  | admin   |

### Produtos (`/products`) — a implementar
| Método | Rota                        | Acesso                 |
|--------|------------------------------|--------------------------|
| GET    | `/products`                 | Público (filtros: categoria, busca, preço) |
| GET    | `/products/:slug`            | Público                  |
| POST   | `/products`                  | artisan                  |
| PATCH  | `/products/:id`              | artisan (dono) / admin   |
| DELETE | `/products/:id`              | artisan (dono) / admin   |
| POST   | `/products/:id/images`       | artisan (dono), multipart/form-data |

### Carrinho (`/cart`) — a implementar
| Método | Rota                | Acesso   |
|--------|----------------------|----------|
| GET    | `/cart`              | customer |
| POST   | `/cart/items`        | customer |
| PATCH  | `/cart/items/:id`    | customer |
| DELETE | `/cart/items/:id`    | customer |

### Pedidos (`/orders`) — a implementar
| Método | Rota                     | Acesso                          |
|--------|---------------------------|------------------------------------|
| POST   | `/orders`                 | customer (converte carrinho)       |
| GET    | `/orders`                 | Autenticado (próprios pedidos, ou da loja se artisan) |
| GET    | `/orders/:id`              | Dono do pedido, dono da loja, ou admin |
| PATCH  | `/orders/:id/status`       | artisan (dono da loja) / admin      |
| PATCH  | `/orders/:id/cancel`       | Dono do pedido, artisan, ou admin   |

### Avaliações (`/reviews`) — a implementar
| Método | Rota                             | Acesso   |
|--------|-----------------------------------|----------|
| POST   | `/reviews`                        | customer |
| GET    | `/reviews/product/:productId`      | Público  |

### Blog (`/posts`) — a implementar
| Método | Rota            | Acesso  |
|--------|------------------|---------|
| GET    | `/posts`         | Público |
| GET    | `/posts/:slug`   | Público |
| POST   | `/posts`         | admin   |
| PATCH  | `/posts/:id`     | admin   |
| DELETE | `/posts/:id`     | admin   |

### Contato (`/contact`) — a implementar
| Método | Rota                    | Acesso  |
|--------|--------------------------|---------|
| POST   | `/contact`               | Público (rate limit rígido) |
| GET    | `/contact`               | admin    |
| PATCH  | `/contact/:id/status`    | admin    |

### Notificações (`/notifications`) — a implementar
| Método | Rota                         | Acesso     |
|--------|-------------------------------|--------------|
| GET    | `/notifications`              | Autenticado  |
| PATCH  | `/notifications/:id/read`     | Autenticado (dono) |
| PATCH  | `/notifications/read-all`     | Autenticado  |

---

## 10. Segurança

- **Helmet** para cabeçalhos HTTP seguros.
- **CORS** restrito por origem configurável (`CORS_ORIGIN`).
- **express-rate-limit** global + limites específicos mais rígidos em rotas
  sensíveis (`/auth/*`, `/contact`).
- **JWT** com dois segredos distintos (access e refresh), nunca reaproveite
  o mesmo segredo para os dois.
- **bcryptjs** para senha, **SHA-256** para tokens (ver `src/utils/hash.util.js`
  para o porquê de usar algoritmos diferentes para cada caso).
- **Soft delete** (`paranoid: true`) nas tabelas `users`, `stores`,
  `products` e `posts` — nunca apague fisicamente esses registros.
- **express-validator** em toda rota que recebe dados do body — nunca
  confie em dado vindo do cliente sem validar.
- **Multer** restringe upload a `image/jpeg`, `image/png`, `image/webp` e a
  um tamanho máximo configurável (`UPLOAD_MAX_FILE_SIZE_MB`).
- Nunca logue senha, token ou dado sensível (ver `src/utils/logger.js`).

---

## 11. Padrão de resposta da API

Sucesso:
```json
{
  "success": true,
  "data": { }
}
```

Erro:
```json
{
  "success": false,
  "error": {
    "message": "Descrição do erro em português",
    "details": []
  }
}
```

Sempre lance erros usando `ApiError` (`src/utils/ApiError.js`) dentro dos
services — o middleware global (`src/middlewares/error.middleware.js`)
cuida de transformar isso na resposta HTTP acima automaticamente. Nunca
retorne `res.status(...).json(...)` de erro diretamente no controller;
lance a exceção e deixe o `next(err)` do controller (já implementado no
padrão `try/catch` de `auth.controller.js`) fazer o resto.

---

## 12. Como rodar o projeto localmente

### Pré-requisitos
- Node.js 22.x
- MariaDB (ou MySQL) 10.x+ rodando localmente ou em container
- npm

### Passo a passo

```bash
# 1. Instale as dependências
npm install

# 2. Copie o arquivo de variáveis de ambiente
cp .env.example .env

# 3. Gere segredos fortes para o JWT e cole no .env
npm run generate:secret
# Copie as duas linhas impressas (JWT_ACCESS_SECRET e JWT_REFRESH_SECRET)
# para dentro do arquivo .env

# 4. Edite o .env com os dados do seu banco local
#    (DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD)

# 5. Crie o banco de dados
npm run db:create

# 6. Rode todas as migrations (cria as 19 tabelas)
npm run migrate

# 7. Popule o banco com dados iniciais (admin + categorias)
npm run seed

# 8. Suba o servidor em modo desenvolvimento (com reload automático)
npm run dev
```

A API estará disponível em `http://localhost:3000/api/v1` (porta
configurável via `PORT` no `.env`). Verifique se está no ar em
`http://localhost:3000/health`.

**Login do admin criado pelo seeder:**
- E-mail: `admin@emendasdemaciel.com.br`
- Senha: `Admin@123`
- ⚠️ Troque essa senha antes de qualquer deploy fora do ambiente local.

---

## 13. Comandos disponíveis

| Comando                      | O que faz                                                        |
|-------------------------------|---------------------------------------------------------------------|
| `npm run dev`                 | Sobe o servidor com nodemon (reinicia sozinho a cada alteração)     |
| `npm start`                   | Sobe o servidor em modo produção (sem reload automático)            |
| `npm run generate:secret`      | Gera dois valores aleatórios fortes para JWT_ACCESS_SECRET e JWT_REFRESH_SECRET |
| `npm run db:create`            | Cria o banco de dados definido no `.env`                            |
| `npm run db:drop`              | Apaga o banco de dados definido no `.env`                           |
| `npm run migrate`              | Executa todas as migrations pendentes                               |
| `npm run migrate:undo`         | Desfaz a última migration executada                                 |
| `npm run migrate:undo:all`     | Desfaz **todas** as migrations (cuidado: apaga toda a estrutura)     |
| `npm run migrate:status`       | Mostra quais migrations já rodaram e quais estão pendentes          |
| `npm run seed`                 | Executa todos os seeders (dados iniciais)                            |
| `npm run seed:undo`            | Desfaz todos os seeders                                              |
| `npm run lint`                 | Roda o ESLint sobre `src/`                                           |
| `npm test`                     | Roda os testes com Jest                                              |

### Criando uma migration ou seeder novos manualmente

Se precisar criar uma migration ou seeder além das 19 já existentes:

```bash
npx sequelize-cli migration:generate --name nome-da-migration
npx sequelize-cli seed:generate --name nome-do-seeder
```

Os arquivos serão criados automaticamente em `/migrations` e `/seeders`
(o caminho já está configurado em `.sequelizerc`).

---

## 14. Como criar uma nova migration/model/módulo

Para adicionar uma entidade nova que não está prevista neste boilerplate,
siga esta ordem (é a ordem que evita erros de referência entre tabelas):

1. **Migration** (`/migrations`): crie a tabela com `queryInterface.createTable`.
   Sempre inclua `created_at`/`updated_at`, e `deleted_at` se a entidade
   precisar de soft delete.
2. **Model** (`/src/models/nomeDaEntidade.model.js`): defina os campos com
   `camelCase` no JS e `field: 'snake_case'` apontando para a coluna real,
   e implemente `associate(models)` se houver relacionamento.
3. **Repository** (`/src/repositories/`): funções puras de acesso a dados
   (find, create, update, delete). Nada de regra de negócio aqui.
4. **Service** (`/src/services/`): regra de negócio, validações complexas,
   orquestração entre repositories. Lance `ApiError` para qualquer erro.
5. **Validator** (`/src/validators/`): regras do `express-validator` para o
   body/params da rota.
6. **Controller** (`/src/controllers/`): lê `req`, chama o service, devolve
   `res.json(...)` no padrão da seção 11.
7. **Routes** (`/src/routes/`): registre os endpoints com os middlewares
   corretos (`authenticate`, `authorize`, `validate`) e importe o router
   novo em `src/routes/index.js`.

Use sempre `auth.*` como referência de como cada um desses arquivos deve
ser escrito.

---

## 15. Roteiro sugerido de implementação

Ordem recomendada para o time júnior implementar os módulos "TODO",
respeitando as dependências entre eles:

1. **Users** — perfil (`/users/me`) — mais simples, ótimo para praticar o
   padrão de camadas.
2. **Stores** — depende de `users` (promoção de papel).
3. **Categories** — independente, simples CRUD.
4. **Products** — depende de `stores` e `categories` (N:M).
5. **Cart** — depende de `products`.
6. **Orders** — depende de `cart` e `products` (controle de estoque é a
   parte mais complexa do projeto — capriche na transação).
7. **Notifications** — depende de `orders` (disparada ao criar pedido).
8. **Reviews** — depende de `orders` (só quem comprou pode avaliar).
9. **Posts** — independente, simples CRUD com upload de imagem.
10. **Contact** — independente, o mais simples de todos.

---

## 16. Fora de escopo no MVP

Para deixar claro o que **não deve** ser implementado nesta fase:

- ❌ Integração real com gateway de pagamento (Mercado Pago, Stripe). O
  pedido é criado com status `pending` e fica assim até uma integração
  futura — planeje o código de `orders` para que um adapter de pagamento
  possa ser plugado depois, mas não implemente o gateway agora.
- ❌ Múltiplas lojas por artesão.
- ❌ Envio de e-mail transacional (confirmação de pedido, etc.) — as
  notificações do MVP são apenas registros no banco (`notifications`),
  consultados pela própria API.
- ❌ Painel administrativo com frontend próprio — esta API só expõe dados;
  a interface fica a cargo do time de frontend.

---

## 17. Convenções de código

- Todo o projeto, comentários, mensagens de erro e commits em
  **português**.
- Nomes de arquivo com sufixo por camada e pontos, ex: `user.controller.js`,
  `user.routes.js`, `user.service.js`, `user.repository.js`,
  `user.model.js` — mantenha esse padrão em qualquer arquivo novo.
- Colunas do banco em `snake_case`; atributos no JS em `camelCase` (o
  Sequelize já faz esse mapeamento via `underscored: true` + `field:`).
- IDs sempre `UUID`, nunca inteiro autoincremento.
- Dinheiro sempre `DECIMAL(10,2)`, nunca `FLOAT`.
- Nenhuma regra de negócio dentro de controller ou de model — regra de
  negócio é sempre responsabilidade do service.
- Toda operação que altera mais de uma tabela de forma relacionada (ex:
  criar pedido + baixar estoque + notificar) deve rodar dentro de uma
  transação Sequelize (`sequelize.transaction`).

---

Qualquer dúvida sobre uma decisão de arquitetura, procure primeiro neste
README antes de decidir por conta própria — o objetivo é manter o projeto
consistente entre todos os módulos implementados pela equipe.
