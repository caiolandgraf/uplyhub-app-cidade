import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Criar usuário exemplo
  const user = await prisma.user.upsert({
    where: { email: "usuario@exemplo.com" },
    update: {},
    create: {
      name: "Usuário Exemplo",
      email: "usuario@exemplo.com",
      coins: 150,
    },
  });

  console.log("Usuário criado:", user);

  // Criar metas exemplo
  const healthMeta = await prisma.meta.upsert({
    where: { id: "health-meta-1" },
    update: {},
    create: {
      id: "health-meta-1",
      type: "HEALTH",
      current: 3,
      target: 10,
      userId: user.id,
    },
  });

  const treeMeta = await prisma.meta.upsert({
    where: { id: "tree-meta-1" },
    update: {},
    create: {
      id: "tree-meta-1",
      type: "TREE",
      current: 2,
      target: 5,
      userId: user.id,
    },
  });

  console.log("Metas criadas:", { healthMeta, treeMeta });

  // Criar cupons exemplo
  const coupon1 = await prisma.coupon.upsert({
    where: { id: "coupon-1" },
    update: {},
    create: {
      id: "coupon-1",
      name: "Desconto Farmácia Central",
      description: "20% de desconto em medicamentos",
      discount: 20,
      validUntil: new Date("2025-12-31"),
      coinsCost: 100,
    },
  });

  const coupon2 = await prisma.coupon.upsert({
    where: { id: "coupon-2" },
    update: {},
    create: {
      id: "coupon-2",
      name: "Desconto Supermercado Verde",
      description: "15% de desconto em produtos orgânicos",
      discount: 15,
      validUntil: new Date("2025-10-31"),
      coinsCost: 75,
    },
  });

  console.log("Cupons criados:", { coupon1, coupon2 });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
