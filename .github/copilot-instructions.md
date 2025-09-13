<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

- [x] Verify that the copilot-instructions.md file in the .github directory is created.

- [x] Clarify Project Requirements
<!-- Projeto UplyHub - aplicação Next.js 15 para hub de serviços da cidade -->

- [x] Scaffold the Project
<!-- Projeto configurado com Next.js 15, TypeScript, TailwindCSS, Prisma e Docker -->

- [x] Customize the Project
<!-- Implementado design acessível, mobile-first, componentes interativos e páginas -->

- [x] Install Required Extensions
<!-- Nenhuma extensão específica necessária -->

- [x] Compile the Project
<!-- Projeto compila com sucesso. Build testado e funcionando -->

- [x] Create and Run Task
<!-- Servidor de desenvolvimento configurado e funcionando em http://localhost:3000 -->

- [x] Launch the Project
<!-- Aplicação rodando localmente. Docker configurado para produção -->

- [x] Ensure Documentation is Complete
<!-- README.md completo com instruções de instalação e uso -->

## Projeto UplyHub - Cidade Digital

### Tecnologias Implementadas

- **Frontend**: Next.js 15 com TypeScript
- **Styling**: TailwindCSS com design acessível
- **Database**: PostgreSQL + Prisma ORM
- **Container**: Docker + Docker Compose
- **Icons**: Lucide React

### Estrutura Implementada

```
src/
├── app/                    # App Router Next.js 15
│   ├── api/               # API Routes (CRUD completo)
│   ├── cupons/            # Página de cupons
│   ├── perfil/            # Página de perfil
│   └── page.tsx           # Dashboard principal
├── components/            # Componentes React
│   ├── Header.tsx         # Header responsivo
│   ├── ProgressBar.tsx    # Barras de progresso
│   ├── ServiceCard.tsx    # Cards de serviços
│   └── CouponCard.tsx     # Cards de cupons
└── lib/                   # Utilitários
    ├── prisma.ts          # Cliente Prisma
    └── utils.ts           # Funções auxiliares
```

### Funcionalidades Implementadas

- ✅ Dashboard com grid de serviços da cidade
- ✅ Sistema de moedas virtuais
- ✅ Progress bars para metas (saúde e árvores)
- ✅ Página de cupons com sistema de resgate
- ✅ Página de perfil com estatísticas
- ✅ API REST completa (Users, Metas, Cupons)
- ✅ Design mobile-first e acessível
- ✅ Configuração Docker completa

### Para Executar

```bash
# Desenvolvimento local
npm install
npm run dev

# Com Docker
docker-compose up -d
```

### Comandos Úteis

```bash
npm run build          # Build de produção
npm run prisma:generate # Gerar cliente Prisma
npm run prisma:studio   # Interface visual BD
```
