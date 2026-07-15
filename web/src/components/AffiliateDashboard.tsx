import React from 'react'

export default function AffiliateDashboard({ stats }: any) {
  return (
    <div style={{border:'1px solid #eee',padding:16,borderRadius:8,maxWidth:600}}>
      <h3>Affiliate Dashboard</h3>
      <div>Clicks: {stats.clicks}</div>
      <div>Conversions: {stats.conversions}</div>
      <div>Earnings: ${stats.earnings.toFixed(2)}</div>
    </div>
  )
}
