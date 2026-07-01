# Orientações para os Times — Emendas de Maciel API

> Documento de apoio para o kickoff da implementação dos módulos do
> boilerplate `emendas-maciel-junior`. Leia em conjunto com o `README.md`
> do projeto — este arquivo trata de **como o trabalho é dividido entre os
> times**; o README trata de **o que cada módulo deve fazer**.

---

## 1. Contexto

A base do projeto já está pronta e é **compartilhada por todos os times**:

- As 19 migrations e os 19 models já existem e não devem ser alterados
  sem alinhamento entre os times (qualquer mudança de schema afeta todo
  mundo).
- O módulo `auth` está 100% implementado e é o **padrão de referência**
  que todo módulo novo deve seguir: `routes → controllers → services →
  repositories → validators`.

O trabalho que falta é implementar os outros 10 módulos, hoje retornando
`501 Not Implemented`.

---

## 2. Divisão dos times

| Time | Módulos | Foco |
|------|---------|------|
| **Time A — Fundação** | Users, Stores, Categories, Contact | Módulos independentes/simples. Termina primeiro e libera dados básicos (categorias, lojas) para os outros times testarem. |
| **Time B — Catálogo** | Products, Posts | Products é o módulo mais denso (CRUD + relação N:M com categorias + upload de imagem). |
| **Time C — Transacional** | Cart, Orders, Notifications, Reviews | O núcleo mais complexo do sistema: controle de estoque com transação e maior cadeia de dependências. |

---

## 3. Distribuição dentro de cada time (5 devs)

### Time A — Fundação
| Dev | Módulo | Observação |
|-----|--------|------------|
| Dev 1 | Users | `GET/PATCH /users/me`, listagem admin |
| Dev 2 + Dev 3 (dupla) | Stores | Envolve promoção de papel `customer → artisan` — vale revisão em dupla |
| Dev 4 | Categories | CRUD simples |
| Dev 5 | Contact | Rota pública com rate limit mais rígido |

### Time B — Catálogo
| Dev | Módulo | Observação |
|-----|--------|------------|
| Dev 1 + Dev 2 | Products (CRUD + categorias) | Módulo mais denso do time |
| Dev 3 | Products (upload de imagem) | Endpoint isolado (`POST /products/:id/images`), pode avançar em paralelo aos Devs 1 e 2 |
| Dev 4 + Dev 5 | Posts | CRUD + tags + upload de capa |

### Time C — Transacional
| Dev | Módulo | Observação |
|-----|--------|------------|
| Dev 1 | Cart | Base para Orders |
| Dev 2 + Dev 3 (dupla) | Orders | Módulo mais delicado do projeto (transação de estoque) — não deixe uma pessoa só |
| Dev 4 | Notifications | Depende de Orders disparar a notificação |
| Dev 5 | Reviews | Depende de Orders para validar "só quem comprou avalia" |

---

## 4. Como rodar os 3 times em paralelo sem travar

A dependência entre módulos é **conceitual** (ex: Orders usa dados de
Cart e Products), não de infraestrutura — o banco já existe e é o mesmo
para todos. Isso significa que **nenhum time precisa esperar a API do
outro estar no ar** para começar a trabalhar:

- Se o Time C precisa de um produto para testar Cart/Orders antes do Time
  B terminar Products, basta inserir um produto de teste direto no banco
  local (via seeder próprio ou `INSERT` manual) — sem depender do endpoint
  do Time B estar pronto.
- O mesmo vale para o Time A: Stores e Categories podem ser semeados
  manualmente nos ambientes dos outros times enquanto o Time A ainda está
  desenvolvendo o CRUD de verdade.

### Sequência sugerida em 3 sprints

**Sprint 1**
- Time A entrega Users, Stores, Categories, Contact.
- Time B inicia Products.
- Time C inicia Cart (usando produtos de teste inseridos manualmente).

**Sprint 2**
- Time B conclui Products e Posts.
- Time C conclui Orders, agora integrando com produtos reais do Time B.

**Sprint 3**
- Time C fecha Notifications e Reviews (dependem de Orders funcionando).
- Todos os times fazem testes de integração cruzados entre os módulos.

---

## 5. Papéis de apoio

- **Um "dono de padrão" por time** (idealmente o dev mais sênior):
  responsável por garantir que todos os módulos do time seguem
  exatamente o padrão do `auth` — mesma estrutura de camadas, mesmos
  nomes de arquivo (`modulo.controller.js`, `modulo.service.js`, etc.),
  uso de `ApiError` para erros, e resposta no formato padrão da API. Com
  3 times trabalhando em paralelo, esse é o maior risco de o código
  divergir entre módulos.
- **Revisão cruzada entre times** ao final de cada sprint: um dev de um
  time revisa um PR de outro time, para espalhar o conhecimento da base
  toda e não deixar cada time "isolado" no seu pedaço.

---

## 6. Convenção de branches

- Uma branch por módulo, não por time — ex: `feature/products`,
  `feature/orders`, `feature/contact`.
- Merge sempre em `develop`, nunca direto em `main`.
- Um módulo com problema não deve travar o merge de outro, mesmo que
  sejam do mesmo time.

---

## 7. Checklist de "pronto" para um módulo

Antes de abrir o PR, cada módulo deve ter:

- [ ] Repository, service, controller e validator implementados (nada de
      regra de negócio em controller ou model).
- [ ] Rotas registradas com os middlewares corretos (`authenticate`,
      `authorize`, `validate`) conforme a tabela de RBAC do README.
- [ ] Erros lançados via `ApiError`, nunca `res.status().json()` direto no
      controller.
- [ ] Resposta no padrão `{ success, data }` / `{ success, error }`.
- [ ] Testado manualmente (ou via teste automatizado) contra o banco
      local, incluindo os casos de erro (ex: tentar editar produto de
      outra loja).
