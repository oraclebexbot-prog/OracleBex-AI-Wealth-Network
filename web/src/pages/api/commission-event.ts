import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../lib/db'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { userId, amount } = req.body
  if (!amount) return res.status(400).send('Missing amount')

  // find the most recent referral (simple heuristic)
  const referral = await prisma.referral.findFirst({ orderBy: { createdAt: 'desc' } })

  let affiliateId = null
  let commission = 0
  if (referral && referral.referrerId) {
    affiliateId = referral.referrerId
    commission = amount * 0.20
  }

  const conv = await prisma.conversion.create({ data: { userId, affiliateId, amount, commission } })

  if (affiliateId) {
    await prisma.affiliate.update({ where: { id: affiliateId }, data: { totalEarned: { increment: commission } } })
  }

  res.json({ conv })
}
