import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../lib/db'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { code } = req.query
  if (!code || typeof code !== 'string') return res.status(400).send('Missing code')
  const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || null
  const ua = req.headers['user-agent'] || ''

  await prisma.click.create({ data: { affiliateCode: code, ip: ip as string, userAgent: ua } })

  // set cookie for 30 days
  res.setHeader('Set-Cookie', `ref=${encodeURIComponent(code)}; Path=/; Max-Age=${60*60*24*30}; SameSite=Lax`)
  res.writeHead(302, { Location: '/' })
  res.end()
}
