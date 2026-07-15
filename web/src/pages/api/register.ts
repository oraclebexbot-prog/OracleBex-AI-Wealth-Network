import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../lib/db'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { email, name } = req.body
  const ref = req.cookies?.ref

  const user = await prisma.user.create({ data: { email, name } })

  if (ref) {
    const affiliate = await prisma.affiliate.findUnique({ where: { code: ref } })
    if (affiliate) {
      await prisma.referral.create({ data: { code: ref, referrerId: affiliate.id, ip: req.headers['x-forwarded-for'] as string || req.socket.remoteAddress || null, userAgent: req.headers['user-agent'] || '', cookieSeen: true } })
    }
  }

  res.status(201).json({ user })
}
