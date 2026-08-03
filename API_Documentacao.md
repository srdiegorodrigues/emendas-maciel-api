# Documentação da API — Guia de Consumo para o Frontend

**Base URL:** `http://SEU_SERVIDOR:8080/api/v1`  
**Formato:** JSON  
**Autenticação:** Bearer Token (JWT)
**Ip do servidor (SEU_SERVIDOR)**
- Local (dentro do Campus Ouro Preto): 10.100.0.175
- Público: http://200.131.68.175/
**Porta:** 8080

---

## Índice

1. [Visão Geral](#1-visão-geral)
2. [Autenticação](#2-autenticação)
3. [Usuário](#3-usuário)
4. [Lojas](#4-lojas)
5. [Produtos](#5-produtos)
6. [Categorias](#6-categorias)
7. [Carrinho](#7-carrinho)
8. [Pedidos](#8-pedidos)
9. [Posts](#9-posts)
10. [Contato](#10-contato)
11. [Distritos](#11-distritos)
12. [Notificações](#12-notificações)
13. [Padrões de Resposta](#13-padrões-de-resposta)
14. [Paginação](#14-paginação)
15. [Erros](#15-erros)
16. [Exemplo de Configuração no Frontend](#16-exemplo-de-configuração-no-frontend)

---

## 1. Visão Geral

### Roles (Perfis de usuário)

| Role | Descrição |
|---|---|
| `customer` | Usuário padrão — compra produtos |
| `artisan` | Dono de loja — criado automaticamente ao criar uma loja |
| `admin` | Administrador — acesso total |

### Autenticação

Rotas protegidas exigem o header:

```
Authorization: Bearer <accessToken>
```

O `accessToken` expira em **15 minutos**. Use o `refreshToken` para renovar sem precisar logar novamente.

---

## 2. Autenticação

> Todas as rotas de autenticação têm **rate limit severo**: máximo 10 tentativas a cada 15 minutos por IP.

### Registrar usuário

```
POST /auth/register
```

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "senha123"
}
```

**Resposta 201:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "role": "customer"
    }
  }
}
```

---

### Login

```
POST /auth/login
```

**Body:**
```json
{
  "email": "joao@email.com",
  "password": "senha123"
}
```

**Resposta 200:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "role": "customer"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR..."
  }
}
```

> **Importante:** Armazene o `accessToken` em memória e o `refreshToken` em `localStorage` ou cookie httpOnly.

---

### Renovar Access Token

```
POST /auth/refresh-token
```

**Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR..."
}
```

**Resposta 200:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR..."
  }
}
```

---

### Logout

```
POST /auth/logout
```

**Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR..."
}
```

**Resposta:** `204 No Content`

---

## 3. Usuário

> Todas as rotas exigem autenticação.

### Meu perfil

```
GET /users/me
Authorization: Bearer <accessToken>
```

**Resposta 200:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@email.com",
    "role": "customer",
    "phone": null,
    "avatarUrl": null,
    "postalCode": null,
    "street": null,
    "houseNumber": null,
    "complement": null,
    "neighborhood": null,
    "city": null,
    "state": null,
    "country": null
  }
}
```

---

### Atualizar perfil

```
PUT /users/me
Authorization: Bearer <accessToken>
```

**Body** (todos os campos são opcionais):
```json
{
  "name": "João Silva",
  "phone": "31999999999",
  "mobilePhone": "31988888888",
  "avatarUrl": "https://...",
  "postalCode": "30000-000",
  "street": "Rua das Flores",
  "houseNumber": "123",
  "complement": "Apto 4",
  "neighborhood": "Centro",
  "city": "Belo Horizonte",
  "state": "MG",
  "country": "Brasil"
}
```

> **Atenção:** O campo `role` não pode ser alterado por esta rota. A promoção a `artisan` ocorre automaticamente ao criar uma loja.

---

### Excluir conta

```
DELETE /users/me
Authorization: Bearer <accessToken>
```

**Resposta:** `204 No Content`

---

## 4. Lojas

### Listar lojas (público)

```
GET /stores?page=1&limit=20&district=São Bartolomeu&segment=artesanato
```

`district` e `segment` são opcionais e usados pelo front-end de Produtores
para filtrar por distrito (ex.: "São Bartolomeu", "Maciel") e por segmento
de atuação. Valores aceitos para `segment`: `artesanato`, `alimentacao`,
`agricultura-familiar`.

**Resposta 200:**
```json
{
  "success": true,
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

---

### Buscar loja por slug (público)

```
GET /stores/:slug
```

---

### Minha loja

```
GET /stores/me
Authorization: Bearer <accessToken>
```

> Retorna a loja do usuário autenticado (404 se ele ainda não criou uma).

---

### Criar loja

```
POST /stores
Authorization: Bearer <accessToken>
```

**Body:**
```json
{
  "name": "Artesanatos da Maria",
  "description": "Produtos artesanais feitos à mão",
  "logoUrl": "https://...",
  "bannerUrl": "https://...",
  "postalCode": "30000-000",
  "street": "Rua das Artes",
  "houseNumber": "10",
  "city": "Ouro Preto",
  "state": "MG",
  "district": "Maciel",
  "segment": "artesanato"
}
```

> `district` e `segment` são opcionais (ver [Listar lojas](#listar-lojas-público)).

> Ao criar uma loja, o usuário é automaticamente promovido de `customer` para `artisan`.

---

### Atualizar loja

```
PUT /stores/:id
Authorization: Bearer <accessToken>
```

> Apenas o dono da loja ou um `admin` pode atualizar.

---

### Excluir loja

```
DELETE /stores/:id
Authorization: Bearer <accessToken>
```

**Resposta:** `204 No Content`

---

## 5. Produtos

### Listar produtos (público)

```
GET /products?page=1&limit=20
```

---

### Buscar produto por slug (público)

```
GET /products/:slug
```

---

### Criar produto

```
POST /products
Authorization: Bearer <accessToken>
```

> Requer role `artisan` ou `admin`.

**Body:**
```json
{
  "name": "Vaso de Cerâmica",
  "description": "Vaso feito à mão em cerâmica rústica",
  "price": 89.90,
  "stockQuantity": 10,
  "storeId": 1
}
```

---

### Atualizar produto

```
PUT /products/:id
Authorization: Bearer <accessToken>
```

---

### Excluir produto

```
DELETE /products/:id
Authorization: Bearer <accessToken>
```

**Resposta:** `204 No Content`

---

### Upload de imagens do produto

```
POST /products/:id/images
Authorization: Bearer <accessToken>
Content-Type: multipart/form-data
```

**Form data:**
- Campo: `images` (múltiplos arquivos, máximo 10)
- Tamanho máximo por arquivo: 5MB

```javascript
// Exemplo com FormData
const formData = new FormData();
files.forEach(file => formData.append('images', file));

fetch(`${BASE_URL}/products/${id}/images`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}` },
  body: formData,
  // NÃO defina Content-Type — o browser define automaticamente com boundary
});
```

---

### Remover imagem

```
DELETE /products/:id/images/:imageId
Authorization: Bearer <accessToken>
```

**Resposta:** `204 No Content`

---

### Reordenar imagens

```
PATCH /products/:id/images/reorder
Authorization: Bearer <accessToken>
```

**Body:**
```json
{
  "orderedIds": [3, 1, 2]
}
```

**Resposta:** `204 No Content`

---

### Definir imagem primária

```
PATCH /products/:id/images/:imageId/primary
Authorization: Bearer <accessToken>
```

**Resposta 200:** retorna a imagem atualizada.

---

## 6. Categorias

### Listar categorias (público)

```
GET /categories
```

---

### Buscar categoria por slug (público)

```
GET /categories/:slug
```

---

### Criar categoria

```
POST /categories
Authorization: Bearer <accessToken>
```

> Requer role `admin`.

**Body:**
```json
{
  "name": "Cerâmica",
  "description": "Peças em cerâmica artesanal"
}
```

---

### Atualizar categoria

```
PUT /categories/:id
Authorization: Bearer <accessToken>
```

> Requer role `admin`.

---

### Excluir categoria

```
DELETE /categories/:id
Authorization: Bearer <accessToken>
```

> Requer role `admin`. Resposta: `204 No Content`.

---

## 7. Carrinho

O carrinho aceita **usuários autenticados** e **visitantes**.

Para visitantes, envie o header:
```
x-session-id: <uuid-gerado-pelo-frontend>
```

```javascript
// Gerar e persistir session-id para visitantes
let sessionId = localStorage.getItem('session_id');
if (!sessionId) {
  sessionId = crypto.randomUUID();
  localStorage.setItem('session_id', sessionId);
}
```

---

### Ver carrinho

```
GET /cart
Authorization: Bearer <accessToken>   (autenticado)
x-session-id: <uuid>                  (visitante)
```

**Resposta 200:**
```json
{
  "success": true,
  "data": {
    "cart": { "id": 1, "userId": 1 },
    "items": [
      {
        "id": 1,
        "productId": 5,
        "quantity": 2,
        "unitPrice": "89.90",
        "Product": { "id": 5, "name": "Vaso de Cerâmica", ... }
      }
    ]
  }
}
```

---

### Adicionar item

```
POST /cart/items
```

**Body:**
```json
{
  "productId": 5,
  "quantity": 2
}
```

---

### Atualizar quantidade

```
PUT /cart/items/:id
```

**Body:**
```json
{
  "quantity": 3
}
```

---

### Remover item

```
DELETE /cart/items/:id
```

**Resposta:** `204 No Content`

---

## 8. Pedidos

> Todas as rotas exigem autenticação.

### Criar pedido a partir do carrinho

```
POST /orders
Authorization: Bearer <accessToken>
```

**Body** (opcional):
```json
{
  "shippingAddress": "Rua das Flores, 123 - Centro - Ouro Preto/MG",
  "notes": "Entregar após às 18h"
}
```

> **Regras:**
> - Todos os itens do carrinho devem ser da **mesma loja**
> - O estoque é validado e decrementado automaticamente
> - O dono da loja recebe uma notificação

---

### Meus pedidos

```
GET /orders/my?page=1&limit=20
Authorization: Bearer <accessToken>
```

---

### Pedidos de uma loja

```
GET /orders/store/:storeId?page=1&limit=20
Authorization: Bearer <accessToken>
```

> Requer role `artisan` ou `admin`.

---

### Todos os pedidos

```
GET /orders?page=1&limit=20
Authorization: Bearer <accessToken>
```

> Requer role `admin`.

---

### Ver pedido

```
GET /orders/:id
Authorization: Bearer <accessToken>
```

> Apenas o dono do pedido ou um `admin` pode ver.

---

### Atualizar status do pedido

```
PATCH /orders/:id/status
Authorization: Bearer <accessToken>
```

> Requer role `artisan` ou `admin`.

**Body:**
```json
{
  "status": "processing"
}
```

**Status disponíveis:** `pending`, `processing`, `shipped`, `delivered`, `cancelled`

> Ao cancelar (`cancelled`), o estoque dos produtos é devolvido automaticamente.

---

## 9. Posts

### Listar posts publicados (público)

```
GET /posts?page=1&limit=20
```

---

### Buscar post por slug (público)

```
GET /posts/:slug
```

---

### Criar post

```
POST /posts
Authorization: Bearer <accessToken>
```

> Requer role `admin` ou `artisan`.

**Body:**
```json
{
  "title": "Título do post",
  "content": "Conteúdo completo...",
  "excerpt": "Resumo curto",
  "coverUrl": "https://..."
}
```

---

### Atualizar post

```
PUT /posts/:id
Authorization: Bearer <accessToken>
```

---

### Publicar post

```
PATCH /posts/:id/publish
Authorization: Bearer <accessToken>
```

> Requer role `admin`. Define `status: published` e `publishedAt: agora`.

---

### Excluir post

```
DELETE /posts/:id
Authorization: Bearer <accessToken>
```

> Requer role `admin`. Resposta: `204 No Content`.

---

## 10. Contato

> Rate limit: máximo 5 mensagens por hora por IP.

### Enviar mensagem (público)

```
POST /contact
```

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "subject": "Dúvida sobre pedido",
  "message": "Gostaria de saber..."
}
```

---

### Listar mensagens

```
GET /contact/messages?page=1&limit=20
Authorization: Bearer <accessToken>
```

> Requer role `admin`.

---

### Atualizar status da mensagem

```
PATCH /contact/messages/:id/status
Authorization: Bearer <accessToken>
```

> Requer role `admin`.

**Body:**
```json
{
  "status": "read"
}
```

---

## 11. Distritos

> Usados pelo front-end para saber quais distritos (São Bartolomeu, Maciel, etc.) já estão liberados para navegação/cadastro de loja. `Store.district` continua sendo texto livre — este cadastro só controla o que aparece como "ativo" no front.

### Listar distritos (público)

```
GET /districts?active=true
```

`active=true` filtra só os ativos; sem o parâmetro, retorna todos.

---

### Criar distrito

```
POST /districts
Authorization: Bearer <accessToken>
```

> Requer role `admin`.

**Body:**
```json
{
  "name": "Maciel",
  "isActive": true
}
```

---

### Atualizar distrito (ex.: ativar/desativar)

```
PUT /districts/:id
Authorization: Bearer <accessToken>
```

> Requer role `admin`.

**Body:**
```json
{
  "isActive": true
}
```

---

### Excluir distrito

```
DELETE /districts/:id
Authorization: Bearer <accessToken>
```

> Requer role `admin`.

---

## 12. Notificações

> Apenas usuários com role `artisan` ou `admin` recebem notificações. Todas as rotas exigem autenticação.

### Listar notificações

```
GET /notifications
Authorization: Bearer <accessToken>
```

**Resposta 200:**
```json
{
  "success": true,
  "data": [...],
  "meta": { "unread": 3 }
}
```

---

### Marcar como lida

```
PATCH /notifications/:id/read
Authorization: Bearer <accessToken>
```

**Resposta:** `204 No Content`

---

### Marcar todas como lidas

```
PATCH /notifications/read-all
Authorization: Bearer <accessToken>
```

**Resposta:** `204 No Content`

---

## 13. Padrões de Resposta

Todas as respostas seguem o mesmo envelope:

### Sucesso com dados
```json
{
  "success": true,
  "data": { ... }
}
```

### Sucesso paginado
```json
{
  "success": true,
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### Sem conteúdo
```
204 No Content
```

### Erro
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Descrição do erro",
    "details": [...]
  }
}
```

---

## 14. Paginação

Rotas paginadas aceitam os parâmetros de query:

| Parâmetro | Padrão | Máximo | Descrição |
|---|---|---|---|
| `page` | 1 | — | Número da página |
| `limit` | 20 | 100 | Itens por página |

```
GET /products?page=2&limit=10
```

---

## 15. Erros

| Código HTTP | Code | Situação |
|---|---|---|
| 400 | `BAD_REQUEST` | Dados inválidos na requisição |
| 401 | `UNAUTHORIZED` | Token ausente ou expirado |
| 403 | `FORBIDDEN` | Sem permissão para a operação |
| 404 | `NOT_FOUND` | Recurso não encontrado |
| 409 | `CONFLICT` | Conflito (ex: e-mail já cadastrado) |
| 422 | `UNPROCESSABLE` | Regra de negócio violada (ex: estoque insuficiente) |
| 429 | `RATE_LIMIT` | Muitas requisições — aguarde e tente novamente |
| 500 | `INTERNAL_ERROR` | Erro interno do servidor |

---

## 16. Exemplo de Configuração no Frontend

```javascript
// services/api.js

const BASE_URL = 'http://10.100.0.175:8080/api/v1';

// Armazena tokens em memória (accessToken) e localStorage (refreshToken)
let accessToken = null;

export function setTokens({ accessToken: at, refreshToken: rt }) {
  accessToken = at;
  if (rt) localStorage.setItem('refreshToken', rt);
}

export function clearTokens() {
  accessToken = null;
  localStorage.removeItem('refreshToken');
}

async function request(method, path, body, options = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;

  // Para carrinho de visitante
  const sessionId = localStorage.getItem('session_id');
  if (sessionId) headers['x-session-id'] = sessionId;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    ...options,
  });

  if (res.status === 204) return null;

  const data = await res.json();

  // Token expirado — tenta renovar automaticamente
  if (res.status === 401 && localStorage.getItem('refreshToken')) {
    const renewed = await renewToken();
    if (renewed) {
      // Repete a requisição original com o novo token
      headers['Authorization'] = `Bearer ${accessToken}`;
      const retry = await fetch(`${BASE_URL}${path}`, {
        method, headers,
        body: body ? JSON.stringify(body) : undefined,
      });
      if (retry.status === 204) return null;
      return retry.json();
    } else {
      clearTokens();
      window.location.href = '/login';
      return;
    }
  }

  if (!res.ok) throw data;
  return data;
}

async function renewToken() {
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) return false;
  try {
    const res = await fetch(`${BASE_URL}/auth/refresh-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });
    if (!res.ok) return false;
    const { data } = await res.json();
    setTokens(data);
    return true;
  } catch {
    return false;
  }
}

export const api = {
  get:    (path)        => request('GET',    path),
  post:   (path, body)  => request('POST',   path, body),
  put:    (path, body)  => request('PUT',    path, body),
  patch:  (path, body)  => request('PATCH',  path, body),
  delete: (path)        => request('DELETE', path),
};

// Upload de arquivos (multipart/form-data)
export async function uploadFiles(path, formData) {
  const headers = {};
  if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;
  // NÃO defina Content-Type — o browser define com boundary automaticamente

  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers,
    body: formData,
  });

  if (!res.ok) throw await res.json();
  return res.json();
}

// ── Serviços ──────────────────────────────────────────────────────────────────

export const authService = {
  register:     (body) => api.post('/auth/register', body),
  login:        (body) => api.post('/auth/login', body),
  refreshToken: (rt)   => api.post('/auth/refresh-token', { refreshToken: rt }),
  logout:       (rt)   => api.post('/auth/logout', { refreshToken: rt }),
};

export const userService = {
  me:       ()     => api.get('/users/me'),
  update:   (body) => api.put('/users/me', body),
  delete:   ()     => api.delete('/users/me'),
};

export const storeService = {
  listar:       (params = {}) => api.get('/stores?' + new URLSearchParams(params)),
  buscarPorSlug:(slug)        => api.get(`/stores/${slug}`),
  criar:        (body)        => api.post('/stores', body),
  atualizar:    (id, body)    => api.put(`/stores/${id}`, body),
  remover:      (id)          => api.delete(`/stores/${id}`),
};

export const productService = {
  listar:          (params = {}) => api.get('/products?' + new URLSearchParams(params)),
  buscarPorSlug:   (slug)        => api.get(`/products/${slug}`),
  criar:           (body)        => api.post('/products', body),
  atualizar:       (id, body)    => api.put(`/products/${id}`, body),
  remover:         (id)          => api.delete(`/products/${id}`),
  uploadImagens:   (id, files)   => {
    const fd = new FormData();
    files.forEach(f => fd.append('images', f));
    return uploadFiles(`/products/${id}/images`, fd);
  },
  removerImagem:   (id, imgId)        => api.delete(`/products/${id}/images/${imgId}`),
  reordenarImagens:(id, orderedIds)   => api.patch(`/products/${id}/images/reorder`, { orderedIds }),
  imagemPrimaria:  (id, imgId)        => api.patch(`/products/${id}/images/${imgId}/primary`),
};

export const categoryService = {
  listar:       ()           => api.get('/categories'),
  buscarPorSlug:(slug)       => api.get(`/categories/${slug}`),
  criar:        (body)       => api.post('/categories', body),
  atualizar:    (id, body)   => api.put(`/categories/${id}`, body),
  remover:      (id)         => api.delete(`/categories/${id}`),
};

export const cartService = {
  verCarrinho: () => api.get('/cart'),
  adicionarItem:   (body)      => api.post('/cart/items', body),
  atualizarItem:   (id, body)  => api.put(`/cart/items/${id}`, body),
  removerItem:     (id)        => api.delete(`/cart/items/${id}`),
};

export const orderService = {
  criar:          (body)       => api.post('/orders', body),
  meusPedidos:    (params = {})=> api.get('/orders/my?' + new URLSearchParams(params)),
  pedidosDaLoja:  (storeId, params = {}) => api.get(`/orders/store/${storeId}?` + new URLSearchParams(params)),
  todos:          (params = {})=> api.get('/orders?' + new URLSearchParams(params)),
  buscarPorId:    (id)         => api.get(`/orders/${id}`),
  atualizarStatus:(id, status) => api.patch(`/orders/${id}/status`, { status }),
};

export const postService = {
  listar:       (params = {}) => api.get('/posts?' + new URLSearchParams(params)),
  buscarPorSlug:(slug)        => api.get(`/posts/${slug}`),
  criar:        (body)        => api.post('/posts', body),
  atualizar:    (id, body)    => api.put(`/posts/${id}`, body),
  publicar:     (id)          => api.patch(`/posts/${id}/publish`),
  remover:      (id)          => api.delete(`/posts/${id}`),
};

export const contactService = {
  enviar:          (body)     => api.post('/contact', body),
  listarMensagens: (params={})=> api.get('/contact/messages?' + new URLSearchParams(params)),
  atualizarStatus: (id, status)=> api.patch(`/contact/messages/${id}/status`, { status }),
};

export const notificationService = {
  listar:           () => api.get('/notifications'),
  marcarComoLida:   (id) => api.patch(`/notifications/${id}/read`),
  marcarTodasLidas: () => api.patch('/notifications/read-all'),
};
```
