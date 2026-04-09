'use client'

import dynamic from 'next/dynamic'

const DynamicApp = dynamic(() => import('@/components/app'), {
  ssr: false,
  loading: () => (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: '#666' }}>Loading Rankwyre Chat OS...</p>
      </div>
    </div>
  ),
})

export default function Page() {
  return <DynamicApp />
}
