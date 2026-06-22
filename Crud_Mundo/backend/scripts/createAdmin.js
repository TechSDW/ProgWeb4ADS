require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@admin.com';
  const password = 'admin123';

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log('Usuário já existe:', existing.email);
    return;
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({ data: { email, passwordHash: hashed } });
  console.log('Usuário criado:', user.id, user.email);
}

main()
  .catch((e) => {
    console.error('Erro ao criar usuário:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
