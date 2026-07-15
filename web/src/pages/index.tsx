import React from 'react'
import AffiliateDashboard from '../components/AffiliateDashboard'

export default function Home() {
  const stats = { clicks: 0, conversions: 0, earnings: 0 }
  return (
    <main style={{fontFamily:'system-ui, sans-serif',padding:32}}>
      <h1>OracleBex — AI Opportunity Discovery</h1>
      <p>AI-driven signals for crypto and forex. Sign up for a 14-day trial.</p>

      <section style={{marginTop:24}}>
        <h2>Affiliate Program</h2>
        <p>Join our affiliate program and earn recurring commissions. Learn more in the affiliate dashboard after you sign up.</p>
        <a href="/api/track-click?code=TESTAFF" style={{display:'inline-block',padding:'8px 12px',background:'#0b6',color:'#fff',borderRadius:6,textDecoration:'none'}}>Try with affiliate link</a>
      </section>

      <section style={{marginTop:40}}>
        <AffiliateDashboard stats={stats} />
      </section>
    </main>
  )
}
