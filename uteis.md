## Gerar Hash

```javascript
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Executar migrates

```bash
npx sequelize-cli db:migrate
```

## Ver status de migrates

```bash
npx sequelize-cli db:migrate:status
```

## Seed

### Execute um seed específico:

```bash
npx sequelize-cli db:seed --seed nome-do-arquivo.js
```

### Execute todos os seeds:

```bash
npx sequelize-cli db:seed:all
```

### Desfazer o último seed:

```bash
npx sequelize-cli db:seed:undo
```

### Desfazer todos os seeds:

```bash
npx sequelize-cli db:seed:undo:all
```