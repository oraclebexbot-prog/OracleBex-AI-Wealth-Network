import { NextApiRequest, NextApiResponse } from 'next'
import { fetchTicker } from '../../../lib/ccxt'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const ticker = await fetchTicker('binance', 'BTC/USDT')
    res.json(ticker)
  } catch (e) {
    res.status(500).json({ error: (e as Error).message })
  }
}
