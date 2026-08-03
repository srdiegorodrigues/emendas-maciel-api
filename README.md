# Emendas de Maciel — API

API REST do marketplace **Emendas de Maciel — Ouro Preto Produtos de Origem**, backend 100% desacoplado para divulgação e venda de produtos artesanais da comunidade de Maciel.

O sistema implementa autenticação com JWT rotativo (access + refresh token), controle de acesso por papel, upload de imagens de produtos, carrinho para usuários autenticados e visitantes, gerenciamento de pedidos com controle de estoque transacional e sistema de notificações para artesãos.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Runtime | Node.js ≥ 22.x |
| Framework | Express 4 |
| ORM | Sequelize 6 |
| Banco de dados | MariaDB |
| Autenticação | JWT (access + refresh token rotativo) + bcrypt (12 rounds) |
| Segurança | Helmet, CORS com whitelist, express-rate-limit |
| Validação | express-validator |
| Upload | Multer (armazenamento local em `uploads/`) |
| Logs | Winston |
| Testes | Jest + Supertest |

---

## Arquitetura

```
routes → controllers → services → repositories → models
```

| Camada | Responsabilidade |
|---|---|
| **routes** | Define endpoints HTTP, aplica middlewares de auth, roles, validação e rate limit |
| **controllers** | Recebe a requisição, delega para o service e formata a resposta via `ApiResponse` |
| **services** | Contém a lógica de negócio (ex.: promoção de role ao criar loja, rotação de refresh token, controle transacional de estoque) |
| **repositories** | Isolam o acesso a dados, desacoplando services do ORM |
| **models** | Representam as tabelas via Sequelize |

Os domínios mais simples (category, cart, post, contact) usam o controller diretamente sobre o model. Auth, Store e Product já têm a camada completa como referência do padrão.

---

## Estrutura de Pastas

```
src/
├── config/          # env, cors, helmet, multer, rateLimiter, sequelize-cli
├── controllers/     # auth, user, store, product, category, cart, order, post, contact, notification
├── middlewares/     # auth, role, validate, upload, error, notFound
├── models/          # Sequelize models (User, Store, Product, ProductImage, Cart, CartItem, Order, OrderItem, Post, Tag, Notification, RefreshToken, ContactMessage…)
├── repositories/    # user, store, product
├── routes/          # index + rotas por domínio
├── services/        # auth, store, product, notification
├── utils/           # ApiError, ApiResponse, catchAsync, paginator, slugify, logger
├── validators/      # auth, store
└── server.js        # entrada da aplicação
migrations/          # 19 migrations cobrindo todos os domínios
seeders/             # seed do usuário admin
tests/               # integration (health) e unit (slugify)
```

---

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Copiar e configurar variáveis de ambiente
cp .env.example .env
# edite o .env com as credenciais do seu MariaDB e os secrets JWT

# 3. Criar o banco de dados
# via mysql client ou MySQL Workbench:
# CREATE DATABASE emendas_maciel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# 4. Rodar as migrations (19 migrations, cobre todos os domínios)
npm run migrate

# 5. (Opcional) Rodar o seeder do admin
npm run seed

# 6. Subir em modo desenvolvimento
npm run dev
```

A API sobe em `http://localhost:3000`, prefixo `/api/v1`.  
Verificação de saúde: `GET /api/v1/health` → `{ "success": true, "data": { "status": "ok" } }`

---

## Variáveis de Ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `PORT` | não | Porta do servidor (padrão: 3000) |
| `API_PREFIX` | não | Prefixo das rotas (padrão: `/api/v1`) |
| `DB_HOST` | sim | Host do MariaDB |
| `DB_NAME` | sim | Nome do banco |
| `DB_USER` | sim | Usuário do banco |
| `DB_PASSWORD` | não | Senha do banco |
| `JWT_ACCESS_SECRET` | **sim** | Secret do access token |
| `JWT_ACCESS_EXPIRES_IN` | não | Validade do access token (padrão: `15m`) |
| `JWT_REFRESH_SECRET` | **sim** | Secret do refresh token |
| `JWT_REFRESH_EXPIRES_IN` | não | Validade do refresh token (padrão: `7d`) |
| `CORS_ORIGIN_WHITELIST` | não | Origens permitidas separadas por vírgula |
| `UPLOAD_DIR` | não | Pasta de uploads (padrão: `uploads`) |

---

## Papéis de Usuário

| Papel | Como se torna | Permissões principais |
|---|---|---|
| `customer` | Padrão ao registrar (`POST /auth/register`) | Comprar, gerenciar próprio carrinho e pedidos |
| `artisan` | Promovido automaticamente ao criar uma loja (`POST /stores`) | Gerenciar própria loja, produtos, pedidos da loja e posts |
| `admin` | Definido via seeder ou manualmente no banco | Acesso total a todos os recursos |

---

## Endpoints

### Autenticação (`/auth`)
> Rate limit: 10 requisições a cada 15 minutos por IP

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/register` | Registrar novo usuário |
| POST | `/auth/login` | Login — retorna access + refresh token |
| POST | `/auth/refresh-token` | Renovar tokens (rotação automática do refresh token) |
| POST | `/auth/logout` | Revogar refresh token |

### Usuário (`/users`)
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/users/me` | ✅ | Dados do usuário autenticado |
| PUT | `/users/me` | ✅ | Atualizar perfil e endereço |
| DELETE | `/users/me` | ✅ | Excluir conta (soft delete) |

### Lojas (`/stores`)
| Método | Rota | Auth | Role | Descrição |
|---|---|---|---|---|
| GET | `/stores` | — | — | Listar lojas (paginado) |
| GET | `/stores/:slug` | — | — | Buscar loja por slug |
| POST | `/stores` | ✅ | any | Criar loja (promove a artisan) |
| PUT | `/stores/:id` | ✅ | dono/admin | Atualizar loja |
| DELETE | `/stores/:id` | ✅ | dono/admin | Excluir loja |

### Produtos (`/products`)
| Método | Rota | Auth | Role | Descrição |
|---|---|---|---|---|
| GET | `/products` | — | — | Listar produtos (paginado) |
| GET | `/products/:slug` | — | — | Buscar produto por slug |
| POST | `/products` | ✅ | artisan/admin | Criar produto |
| PUT | `/products/:id` | ✅ | artisan/admin | Atualizar produto |
| DELETE | `/products/:id` | ✅ | artisan/admin | Excluir produto |
| POST | `/products/:id/images` | ✅ | artisan/admin | Upload de imagens (multipart, campo `images`, máx. 10) |
| DELETE | `/products/:id/images/:imageId` | ✅ | artisan/admin | Remover imagem |
| PATCH | `/products/:id/images/reorder` | ✅ | artisan/admin | Reordenar imagens |
| PATCH | `/products/:id/images/:imageId/primary` | ✅ | artisan/admin | Definir imagem primária |

### Categorias (`/categories`)
| Método | Rota | Auth | Role | Descrição |
|---|---|---|---|---|
| GET | `/categories` | — | — | Listar categorias |
| GET | `/categories/:slug` | — | — | Buscar por slug |
| POST | `/categories` | ✅ | admin | Criar categoria |
| PUT | `/categories/:id` | ✅ | admin | Atualizar categoria |
| DELETE | `/categories/:id` | ✅ | admin | Excluir categoria |

### Carrinho (`/cart`)
> Aceita usuário autenticado **ou** visitante (header `x-session-id: <uuid>`)

| Método | Rota | Descrição |
|---|---|---|
| GET | `/cart` | Ver carrinho e itens |
| POST | `/cart/items` | Adicionar item |
| PUT | `/cart/items/:id` | Atualizar quantidade |
| DELETE | `/cart/items/:id` | Remover item |

### Pedidos (`/orders`)
| Método | Rota | Auth | Role | Descrição |
|---|---|---|---|---|
| POST | `/orders` | ✅ | any | Criar pedido a partir do carrinho |
| GET | `/orders/my` | ✅ | any | Meus pedidos |
| GET | `/orders/store/:storeId` | ✅ | artisan/admin | Pedidos de uma loja |
| GET | `/orders` | ✅ | admin | Todos os pedidos |
| GET | `/orders/:id` | ✅ | dono/admin | Ver pedido |
| PATCH | `/orders/:id/status` | ✅ | artisan/admin | Atualizar status |

Status disponíveis: `pending` → `processing` → `shipped` → `delivered` / `cancelled`  
Ao cancelar, o estoque é devolvido automaticamente em transação.

### Posts (`/posts`)
| Método | Rota | Auth | Role | Descrição |
|---|---|---|---|---|
| GET | `/posts` | — | — | Listar posts publicados (paginado) |
| GET | `/posts/:slug` | — | — | Buscar post por slug |
| POST | `/posts` | ✅ | admin/artisan | Criar post |
| PUT | `/posts/:id` | ✅ | admin/artisan | Atualizar post |
| PATCH | `/posts/:id/publish` | ✅ | admin | Publicar post |
| DELETE | `/posts/:id` | ✅ | admin | Excluir post |

### Contato (`/contact`)
> Rate limit: 5 mensagens por hora por IP

| Método | Rota | Auth | Role | Descrição |
|---|---|---|---|---|
| POST | `/contact` | — | — | Enviar mensagem |
| GET | `/contact/messages` | ✅ | admin | Listar mensagens |
| PATCH | `/contact/messages/:id/status` | ✅ | admin | Atualizar status |

### Notificações (`/notifications`)
> Apenas para `artisan` e `admin`

| Método | Rota | Descrição |
|---|---|---|
| GET | `/notifications` | Listar notificações (retorna também `meta.unread`) |
| PATCH | `/notifications/:id/read` | Marcar como lida |
| PATCH | `/notifications/read-all` | Marcar todas como lidas |

---

## Padrão de Resposta

```json
{ "success": true, "data": { ... } }
{ "success": true, "data": [...], "meta": { "page": 1, "limit": 20, "total": 100, "totalPages": 5 } }
{ "success": false, "error": { "code": "NOT_FOUND", "message": "..." } }
```

---

## Scripts

```bash
npm run dev          # Desenvolvimento com nodemon
npm start            # Produção
npm run migrate      # Rodar migrations
npm run migrate:undo # Reverter última migration
npm run seed         # Rodar seeders
npm test             # Executar testes (Jest + Supertest)
npm run lint         # ESLint
```

---

## Migrations

19 migrations cobrindo todos os domínios do sistema, prontas para execução:

```
create-users → create-refresh-tokens → create-stores → create-categories
→ create-products → create-product-images → create-carts → create-cart-items
→ create-orders → create-order-items → create-posts → create-tags
→ create-post-tags → create-contact-messages → create-category-product
→ create-notifications → alter-users-add-address → alter-stores-add-address
→ alter-products-remove-category-id
```

---

## Segurança

- **Helmet** — headers HTTP de segurança
- **CORS** com whitelist explícita via `CORS_ORIGIN_WHITELIST`
- **Rate limiting** em três níveis: geral (100 req/min), autenticação (10 req/15min), contato (5/hora)
- **Refresh token rotativo** — cada uso invalida o token anterior (hash SHA-256 armazenado, nunca o token bruto)
- **bcrypt** com 12 rounds para senhas
- **express-validator** com sanitização em todas as rotas de entrada
- **sanitize-html** para campos de texto livre