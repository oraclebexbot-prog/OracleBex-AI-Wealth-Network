import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function seed() {
  await prisma.affiliate.create({ data: { userId: 'seed-user', code: 'SEED100', tier: 1 } }).catch(()=>{})
  console.log('seed complete')
}

seed().catch(e=>{ console.error(e); process.exit(1) }).finally(()=>prisma.$disconnect())
