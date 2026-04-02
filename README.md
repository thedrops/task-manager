# Gerenciador de Tarefas

Aplicação de gerenciamento de tarefas construída com Next.js, Prisma e SQLite.

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm, yarn, pnpm ou bun

## Configuração e Inicialização

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo de exemplo e ajuste se necessário:

```bash
cp example.env .env
```

O arquivo `.env` já vem configurado para usar um banco SQLite local:

```env
DATABASE_URL="file:./dev.db"
```

### 3. Criar o banco de dados e rodar as migrations

```bash
npx prisma migrate dev
```

Esse comando cria o arquivo `dev.db`, aplica todas as migrations e gera o Prisma Client.

### 4. (Opcional) Visualizar o banco de dados

```bash
npx prisma studio
```

Abre uma interface web em [http://localhost:5555](http://localhost:5555) para inspecionar os dados.

### 5. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor em modo desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Inicia o servidor em modo produção |
| `npm run lint` | Executa o linter |
| `npx prisma migrate dev` | Aplica migrations e recria o banco |
| `npx prisma studio` | Abre o painel visual do banco de dados |

---

## Tecnologias

- [Next.js 16](https://nextjs.org/docs)
- [Prisma ORM](https://www.prisma.io/docs) com SQLite
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
