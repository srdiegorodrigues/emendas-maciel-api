# Tutorial — Versionamento no GitHub (Emendas de Maciel API)

Este tutorial explica como usar o Git e o GitHub corretamente durante o
desenvolvimento do projeto, para que os três times trabalhem em paralelo
sem conflitos e sem perder código. Leia junto com o `README.md` (o que
cada módulo deve fazer) e o `orientacoes-para-os-times.md` (divisão do
trabalho).

---

## Índice

1. [Conceitos básicos](#1-conceitos-básicos)
2. [Estrutura de branches do projeto](#2-estrutura-de-branches-do-projeto)
3. [Configuração inicial (uma vez só)](#3-configuração-inicial-uma-vez-só)
4. [Passo a passo: implementando um módulo](#4-passo-a-passo-implementando-um-módulo)
5. [Como escrever boas mensagens de commit](#5-como-escrever-boas-mensagens-de-commit)
6. [Abrindo um Pull Request](#6-abrindo-um-pull-request)
7. [Revisando o PR de outra pessoa](#7-revisando-o-pr-de-outra-pessoa)
8. [Resolvendo conflitos](#8-resolvendo-conflitos)
9. [Mantendo sua branch atualizada](#9-mantendo-sua-branch-atualizada)
10. [O que NUNCA commitar](#10-o-que-nunca-commitar)
11. [Regras específicas deste projeto](#11-regras-específicas-deste-projeto)
12. [Erros comuns e como resolver](#12-erros-comuns-e-como-resolver)
13. [Checklist antes de abrir um PR](#13-checklist-antes-de-abrir-um-pr)

---

## 1. Conceitos básicos

Antes de mais nada, três ideias que sustentam tudo o que vem a seguir:

- **Repositório (repo):** o projeto inteiro, com todo o histórico de
  alterações. Existe **um único repositório** para os três times — não
  criem repositórios separados por time (isso foi decidido junto com
  vocês e está registrado no `orientacoes-para-os-times.md`).
- **Branch:** uma linha paralela de desenvolvimento. Permite que várias
  pessoas mexam no código ao mesmo tempo sem que o trabalho de uma
  atrapalhe o da outra, até o momento em que as mudanças são reunidas.
- **Commit:** um "salvamento" do seu progresso, com uma mensagem
  explicando o que mudou. Cada commit é um ponto ao qual você pode
  voltar se algo der errado.

---

## 2. Estrutura de branches do projeto

```
main        → produção. Protegida. Só recebe merge de develop via PR.
develop     → integração. Protegida. Só recebe merge via PR.
feature/*   → uma branch por módulo. Ex:
              feature/users, feature/stores, feature/categories, feature/contact
              feature/products, feature/products-upload, feature/posts
              feature/cart, feature/orders, feature/notifications, feature/reviews
```

Regra simples: **você nunca trabalha direto em `main` ou `develop`.**
Todo trabalho acontece em uma branch `feature/*`, que depois vira um
Pull Request (PR) para `develop`.

```
main
 ↑ (PR, só no fim do mês / fim de sprint)
develop
 ↑ (PR de cada módulo, ao longo do mês)
feature/products    feature/orders    feature/users   ...
```

---

## 3. Configuração inicial (uma vez só)

### 3.1. Instale o Git
Verifique se já tem instalado:
```bash
git --version
```
Se não tiver, baixe em [git-scm.com](https://git-scm.com/downloads).

### 3.2. Configure seu nome e e-mail
Isso identifica quem fez cada commit — use o mesmo e-mail da sua conta
do GitHub:
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

### 3.3. Clone o repositório
Peça o link do repositório ao seu líder de time e rode:
```bash
git clone https://github.com/organizacao/emendas-maciel-api.git
cd emendas-maciel-api
```

### 3.4. Confirme que está na branch develop
```bash
git checkout develop
git pull origin develop
```

---

## 4. Passo a passo: implementando um módulo

Exemplo prático: você foi escalado para implementar o módulo **Categories**.

### Passo 1 — Atualize sua develop local
Sempre comece por aqui, mesmo que você tenha feito isso ontem — outras
pessoas podem ter mesclado código enquanto você não estava trabalhando:
```bash
git checkout develop
git pull origin develop
```

### Passo 2 — Crie sua branch a partir da develop atualizada
```bash
git checkout -b feature/categories
```
Use sempre o padrão `feature/nome-do-modulo`, em minúsculas, com hífen.
Isso deixa claro pra todo mundo o que está sendo desenvolvido em cada
branch, só de olhar a lista no GitHub.

### Passo 3 — Desenvolva e salve seu progresso aos poucos
Não espere terminar o módulo inteiro para commitar. Faça commits
pequenos e frequentes, cada um representando um passo concluído:

```bash
git add src/repositories/category.repository.js
git commit -m "feat(categories): cria repository de categorias"

git add src/services/category.service.js
git commit -m "feat(categories): cria service com CRUD de categorias"

git add src/validators/category.validator.js
git commit -m "feat(categories): adiciona validação de nome e slug"

git add src/controllers/category.controller.js
git commit -m "feat(categories): cria controller de categorias"

git add src/routes/category.routes.js
git commit -m "feat(categories): implementa rotas do módulo de categorias"
```

> 💡 Use `git status` a qualquer momento para ver quais arquivos foram
> alterados e ainda não foram commitados.

### Passo 4 — Envie sua branch para o GitHub
Na primeira vez que enviar essa branch:
```bash
git push -u origin feature/categories
```
Nas próximas vezes, basta:
```bash
git push
```

### Passo 5 — Abra o Pull Request
Veja a seção 6.

---

## 5. Como escrever boas mensagens de commit

Use o padrão **Conventional Commits** — é simples e deixa o histórico do
projeto legível para todo mundo, inclusive para quem vai revisar seu PR:

```
tipo(módulo): descrição curta no imperativo
```

| Tipo | Quando usar |
|------|-------------|
| `feat` | uma funcionalidade nova |
| `fix` | correção de um bug |
| `refactor` | mudança de código que não altera comportamento |
| `test` | adição ou ajuste de testes |
| `docs` | mudança em documentação (README, etc.) |
| `chore` | tarefa de manutenção (ex: atualizar dependência) |

Exemplos bons:
```
feat(products): adiciona upload de imagem do produto
fix(orders): corrige cálculo do subtotal ao cancelar pedido
refactor(cart): move validação de estoque para o service
docs(readme): atualiza mapa de rotas do módulo de reviews
```

Exemplos a evitar:
```
ajustes                     ← não diz o quê
mudei o arquivo de produto  ← não é imperativo, é vago
fix                          ← sem contexto nenhum
WIP                          ← evite commitar "trabalho em progresso" na develop
```

---

## 6. Abrindo um Pull Request

1. Acesse o repositório no GitHub. Depois do `git push`, o GitHub
   normalmente já mostra um botão **"Compare & pull request"** para a
   branch que você acabou de enviar.
2. Confirme que o PR está indo de `feature/categories` **para**
   `develop` (não para `main`).
3. Preencha o título seguindo o mesmo padrão dos commits, ex:
   `feat(categories): implementa CRUD de categorias`.
4. Na descrição, inclua:
   - O que foi implementado.
   - Como testar (pode referenciar a collection do Postman, ex: "rodar
     a pasta Categories da collection").
   - Se depende de algo de outro módulo (ex: "assume que já existe pelo
     menos 1 categoria — use o seeder").
5. Peça revisão de **alguém de outro time** (reforça a integração entre
   times e espalha o conhecimento do projeto inteiro — combinado no
   `orientacoes-para-os-times.md`).
6. Aguarde a aprovação antes de fazer o merge.

---

## 7. Revisando o PR de outra pessoa

Ser revisor não é só apertar "Approve". Ao revisar um PR de outro
módulo, confira:

- [ ] O módulo segue o padrão de camadas do `auth` (routes → controllers
      → services → repositories)?
- [ ] Erros são lançados com `ApiError`, não com `res.status().json()`
      direto no controller?
- [ ] As respostas seguem o formato `{ success, data }` / `{ success,
      error }`?
- [ ] As rotas usam os middlewares certos (`authenticate`, `authorize`,
      `validate`) conforme a tabela de RBAC do README?
- [ ] Não há nenhuma migration ou model **existente** sendo alterado sem
      combinar antes com os outros líderes?
- [ ] O `.env` ou qualquer segredo não foi commitado por engano?

Se estiver tudo certo, aprove o PR. Se encontrar algo, comente
diretamente na linha do código no GitHub — isso é mais claro do que
mandar mensagem separada no WhatsApp.

---

## 8. Resolvendo conflitos

Um conflito acontece quando duas pessoas alteram a **mesma linha** do
**mesmo arquivo** de formas diferentes. No nosso projeto isso deve ser
raro, porque cada módulo mexe nos próprios arquivos — mas pode acontecer
em `src/routes/index.js` e no `package.json`, que são compartilhados.

Se o GitHub avisar que seu PR tem conflito com a `develop`:

```bash
git checkout feature/categories
git fetch origin
git merge origin/develop
```

O Git vai marcar o(s) arquivo(s) em conflito assim:
```
<<<<<<< HEAD
router.use('/contact', contactRoutes);
=======
router.use('/categories', categoryRoutes);
>>>>>>> origin/develop
```

Edite o arquivo manualmente, mantendo as duas linhas (geralmente é isso
que se quer em `routes/index.js` — as duas rotas devem existir):
```js
router.use('/contact', contactRoutes);
router.use('/categories', categoryRoutes);
```

Depois de resolver, remova os marcadores (`<<<<<<<`, `=======`,
`>>>>>>>`), salve o arquivo e finalize:
```bash
git add src/routes/index.js
git commit -m "merge: resolve conflito em routes/index.js"
git push
```

> Na dúvida sobre qual lado do conflito manter, chame quem fez a outra
> alteração antes de decidir sozinho.

---

## 9. Mantendo sua branch atualizada

Se você está há alguns dias trabalhando na sua branch e outras pessoas
já mesclaram código na `develop`, é saudável trazer essas mudanças para
a sua branch antes de abrir o PR — isso evita que o conflito apareça só
na hora do merge final:

```bash
git checkout develop
git pull origin develop
git checkout feature/categories
git merge develop
```

Se aparecer conflito, resolva como na seção 8.

---

## 10. O que NUNCA commitar

- `.env` — já está no `.gitignore` do projeto, então normalmente nem
  aparece no `git status`. Se aparecer, **não** dê `git add` nele.
- `node_modules/` — também já ignorado.
- Segredos, senhas, tokens ou chaves de API "hardcoded" no código.
- Arquivos de upload de teste (`uploads/products/*`, `uploads/posts/*`)
  — também já ignorados pelo `.gitignore`.

Se perceber que commitou um `.env` por engano **antes de dar push**:
```bash
git reset HEAD~1
```
Isso desfaz o último commit (mantendo as alterações no seu computador,
só remove do histórico). Se já tiver dado `push`, avise o líder do seu
time imediatamente — nesse caso é preciso trocar os segredos vazados
(gerar novos com `npm run generate:secret`), não só remover do Git.

---

## 11. Regras específicas deste projeto

Reforçando o que já foi combinado:

- **Ninguém edita as 19 migrations ou models existentes** sem alinhar
  com os três líderes antes. Se faltar uma coluna, crie uma migration
  **nova** (`npx sequelize-cli migration:generate --name nome`), nunca
  edite a antiga — outros times já rodaram a migration original nos
  próprios bancos locais.
- **`src/routes/index.js`**: cada PR só adiciona a própria linha, nunca
  reescreve o arquivo inteiro.
- **`package.json`**: se seu módulo precisa de uma dependência nova,
  rode `npm install nome-do-pacote` (isso já atualiza o `package.json` e
  o `package-lock.json` corretamente) em vez de editar o arquivo à mão.
- **Sem sistema de pagamento nesta etapa** — não commitem integração com
  gateway (Mercado Pago, Stripe etc.); o pedido fica com status
  `pending` mesmo, isso é esperado.

---

## 12. Erros comuns e como resolver

**"fatal: not a git repository"**
Você não está dentro da pasta do projeto. Rode `cd emendas-maciel-api`.

**"Your branch is behind 'origin/develop' by X commits"**
Sua develop local está desatualizada. Rode `git pull origin develop`.

**"error: failed to push some refs"**
Alguém enviou commits para a mesma branch antes de você. Rode:
```bash
git pull origin feature/categories
```
resolva qualquer conflito (seção 8) e tente o `git push` de novo.

**Commitei na `develop` (ou `main`) por engano, sem querer**
Não dê push. Crie a branch certa a partir do ponto atual e depois
reverta a develop:
```bash
git checkout -b feature/categories
git checkout develop
git reset --hard origin/develop
git checkout feature/categories
```

**Quero desfazer alterações não commitadas em um arquivo**
```bash
git checkout -- nome-do-arquivo.js
```

**Esqueci em qual branch estou**
```bash
git branch
```
A branch atual aparece marcada com `*`.

---

## 13. Checklist antes de abrir um PR

- [ ] `git pull origin develop` foi rodado recentemente e não há
      conflito pendente.
- [ ] O módulo segue o padrão de camadas do `auth`.
- [ ] Testei manualmente pelo menos o fluxo principal na collection do
      Postman (ver `COMO-TESTAR-A-API.md`).
- [ ] Testei também um caso de erro (ex: sem token, dado inválido).
- [ ] Nenhuma migration/model existente foi alterada.
- [ ] Nenhum `.env` ou segredo foi commitado.
- [ ] As mensagens de commit seguem o padrão `tipo(módulo): descrição`.
- [ ] O PR está apontando para `develop`, não para `main`.
- [ ] Pedi revisão de alguém de outro time.

---

Qualquer dúvida durante o processo, chamem o líder do time ou postem no
grupo — é normal errar comando de Git no começo, o importante é pedir
ajuda antes de forçar (`--force`) qualquer coisa.
