import prisma from './db'

export async function findAffiliateByCode(code: string) {
  return prisma.affiliate.findUnique({ where: { code } })
}

export async function recordClick(code: string, ip?: string, ua?: string) {
  return prisma.click.create({ data: { affiliateCode: code, ip, userAgent: ua } })
}
