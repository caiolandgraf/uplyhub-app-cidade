# 🎯 Quick Start Guide - UplyHub

## ⚡ Início Rápido

### Desenvolvimento Local

```bash
npm install
npm run dev
```

Acesse: http://localhost:3000

### Com Docker (Recomendado para Produção)

```bash
# Copie as variáveis de ambiente
cp .env.example .env

# Inicie todos os serviços
docker-compose up -d

# Configure o banco de dados
docker-compose exec app npx prisma generate
docker-compose exec app npx prisma db push
docker-compose exec app npx prisma db seed
```

## 🏗️ Estrutura do Projeto

### Páginas Principais

- `/` - Dashboard principal com grid de serviços
- `/cupons` - Página de cupons resgatáveis
- `/perfil` - Perfil do usuário e estatísticas

### APIs Disponíveis

- `GET/POST /api/users` - Gerenciar usuários
- `GET/PUT/DELETE /api/users/[id]` - Usuário específico
- `GET/POST /api/metas` - Gerenciar metas
- `GET/POST /api/cupons` - Gerenciar cupons

### Componentes Principais

- `Header` - Cabeçalho com pesquisa e perfil
- `ProgressBar` - Progresso das metas
- `ServiceCard` - Cards dos serviços da cidade
- `CouponCard` - Cards de cupons

## 🎨 Design System

### Cores Principais

- **Verde Primary**: #22c55e (sustentabilidade)
- **Azul Secondary**: #3b82f6 (saúde)
- **Laranja Accent**: #f97316 (cupons/ações)

### Responsividade

- **Mobile First**: Design otimizado para móveis
- **Breakpoints**: sm: 640px, md: 768px, lg: 1024px
- **Grid Adaptativo**: 2 cols mobile → 4 cols desktop

## 🔧 Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Servidor dev com Turbopack
npm run build            # Build de produção
npm run lint             # Linting

# Banco de Dados
npm run prisma:generate  # Gerar cliente
npm run prisma:studio    # Interface visual
npm run prisma:push      # Sincronizar schema
npm run prisma:seed      # Dados iniciais

# Docker
docker-compose up -d     # Iniciar serviços
docker-compose logs -f   # Ver logs
docker-compose down      # Parar serviços
```

## 📊 Dados de Exemplo

### Usuário Padrão

- **Nome**: Maria Silva
- **Email**: maria.silva@email.com
- **Moedas**: 150

### Metas

- **Saúde**: 3/10 exercícios completados
- **Árvores**: 2/5 árvores plantadas

### Cupons Disponíveis

- Farmácia Central (20% - 100 moedas)
- Supermercado Verde (15% - 75 moedas)
- Restaurante Família (25% - 120 moedas)
- Academia Vida Saudável (30% - 200 moedas)

## 🚀 Deploy

### Vercel (Recomendado)

```bash
vercel --prod
```

### Docker Production

```bash
docker build -t uplyhub .
docker run -p 3000:3000 --env-file .env uplyhub
```

### Variáveis de Ambiente Necessárias

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="sua-chave-secreta"
NEXTAUTH_URL="https://seu-dominio.com"
```

## 🔍 Troubleshooting

### Problema com Fonts

Se aparecerem avisos sobre Google Fonts, é normal quando offline. As fontes fallback serão usadas.

### Erro Prisma Client

```bash
npx prisma generate
```

### Problema com Build

```bash
rm -rf .next node_modules
npm install
npm run build
```
