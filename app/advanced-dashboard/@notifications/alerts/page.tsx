import Link from 'next/link'
import React from 'react'

const AlertsPage = () => {
  return (
    <div className='border'>
        <h2>Alerts Page</h2>
        <Link href={'/advanced-dashboard'}>go back</Link>
    </div>
  )
}

export default AlertsPage