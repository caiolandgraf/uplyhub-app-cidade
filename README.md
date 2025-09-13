# UplyHub - Cidade Digital

Um aplicativo web moderno para conectar cidadãos aos serviços municipais, desenvolvido com **Next.js 15**, **Prisma ORM**, **PostgreSQL** e **Docker**.

## 🚀 Funcionalidades

- **Hub de Serviços da Cidade**: Acesso rápido a Copel, Sanepar, agendamentos SUS, emergências e denúncias
- **Sistema de Moedas Virtuais**: Ganhe moedas ao completar metas de saúde e plantar árvores
- **Metas Gamificadas**: Progress bars visuais para metas de saúde e sustentabilidade
- **Cupons de Desconto**: Use moedas virtuais para resgatar descontos exclusivos
- **Interface Acessível**: Design mobile-first otimizado para idosos
- **Tema Claro**: Interface limpa e minimalista com boa legibilidade

## 🛠️ Tecnologias

- **Frontend**: Next.js 15, React 18, TypeScript
- **Estilização**: TailwindCSS
- **Banco de Dados**: PostgreSQL + Prisma ORM
- **Containerização**: Docker + Docker Compose
- **Ícones**: Lucide React

## 📦 Estrutura do Projeto

```
uplyhub-app-cidade/
├── src/
│   ├── app/                    # App Router (Next.js 15)
│   │   ├── api/               # API Routes
│   │   │   ├── users/         # Endpoints de usuários
│   │   │   ├── metas/         # Endpoints de metas
│   │   │   └── cupons/        # Endpoints de cupons
│   │   ├── cupons/            # Página de cupons
│   │   ├── perfil/            # Página de perfil
│   │   ├── globals.css        # Estilos globais
│   │   ├── layout.tsx         # Layout principal
│   │   └── page.tsx           # Página inicial
│   ├── components/            # Componentes React
│   │   ├── Header.tsx         # Cabeçalho com menu e pesquisa
│   │   ├── ProgressBar.tsx    # Barra de progresso das metas
│   │   ├── ServiceCard.tsx    # Cards dos serviços
│   │   └── CouponCard.tsx     # Cards dos cupons
│   └── lib/                   # Utilitários
│       ├── prisma.ts          # Cliente Prisma
│       └── utils.ts           # Funções utilitárias
├── prisma/
│   ├── schema.prisma          # Schema do banco
│   └── seed.ts                # Dados iniciais
├── docker-compose.yml         # Configuração Docker
├── Dockerfile                 # Imagem da aplicação
└── package.json              # Dependências
```

## 🐳 Execução com Docker

### Pré-requisitos

- Docker Desktop instalado
- Git

### 1. Clone o Repositório

```bash
git clone <url-do-repositorio>
cd uplyhub-app-cidade
```

### 2. Configure as Variáveis de Ambiente

```bash
cp .env.example .env
```

### 3. Inicie os Serviços

```bash
# Inicia PostgreSQL e a aplicação Next.js
docker-compose up -d

# Para ver os logs
docker-compose logs -f
```

### 4. Configure o Banco de Dados

```bash
# Gera o cliente Prisma
docker-compose exec app npx prisma generate

# Executa as migrações
docker-compose exec app npx prisma db push

# Popula o banco com dados iniciais
docker-compose exec app npx prisma db seed
```

### 5. Acesse a Aplicação

- **Aplicação**: http://localhost:3000
- **Banco de Dados**: localhost:5432

## 💻 Desenvolvimento Local

### 1. Instale as Dependências

```bash
npm install
```

### 2. Inicie o PostgreSQL

```bash
# Apenas o banco de dados
docker-compose up pg -d
```

### 3. Configure o Prisma

```bash
# Gera o cliente
npx prisma generate

# Sincroniza o schema
npx prisma db push

# Popula com dados iniciais
npx prisma db seed
```

### 4. Inicie o Servidor de Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em http://localhost:3000

## 🗄️ Banco de Dados

### Modelos Prisma

- **User**: Usuários do sistema com nome, email e moedas virtuais
- **Meta**: Metas de saúde e árvores com progresso atual
- **Coupon**: Cupons de desconto com validade e custo em moedas

### Comandos Úteis

```bash
# Visualizar banco de dados
npx prisma studio

# Reset completo do banco
npx prisma migrate reset

# Nova migração
npx prisma migrate dev --name nova-feature
```

## 🎨 Interface e Acessibilidade

### Características Principais

- **Mobile First**: Otimizado para dispositivos móveis
- **Fonte Legível**: Tamanhos de fonte adequados para idosos
- **Alto Contraste**: Cores que facilitam a leitura
- **Botões Grandes**: Fácil interação em telas touch
- **Navegação Simples**: Interface intuitiva e clara

### Paleta de Cores

- **Primária**: Verde (#22c55e) - Sustentabilidade
- **Secundária**: Azul (#3b82f6) - Saúde
- **Acentos**: Laranja (#f97316) - Cupons e alertas

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento
npm run build        # Build para produção
npm run start        # Inicia servidor de produção
npm run lint         # Executa linter

# Prisma
npm run prisma:generate  # Gera cliente Prisma
npm run prisma:push     # Sincroniza schema
npm run prisma:migrate  # Executa migrações
npm run prisma:studio   # Interface visual do banco
```

## 🌱 Dados Iniciais

O sistema vem com dados de exemplo:

- **Usuário**: Maria Silva (maria.silva@email.com)
- **Moedas**: 150 moedas virtuais
- **Metas**: 3/10 exercícios, 2/5 árvores
- **Cupons**: Farmácia, supermercado, restaurante e academia

## 🚀 Deploy

### Variáveis de Ambiente (Produção)

```env
DATABASE_URL="sua-connection-string-postgresql"
NEXTAUTH_SECRET="sua-chave-secreta"
NEXTAUTH_URL="https://seu-dominio.com"
```

### Docker em Produção

```bash
# Build da imagem
docker build -t uplyhub .

# Execução
docker run -p 3000:3000 --env-file .env uplyhub
```

## 📱 Funcionalidades Futuras

- [ ] Autenticação com NextAuth.js
- [ ] Notificações push
- [ ] Integração com APIs municipais
- [ ] Localização e mapas
- [ ] Chat de suporte
- [ ] Modo offline
- [ ] Métricas e analytics

## 🤝 Contribuição

1. Fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas e suporte:

- Email: suporte@uplyhub.com
- Issues: GitHub Issues
- Documentação: [Wiki do Projeto]
