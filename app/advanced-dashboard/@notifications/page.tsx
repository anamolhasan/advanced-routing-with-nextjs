import Link from 'next/link'
import React from 'react'

const Notifications = () => {
  return (
    <div className='border'>
       <h3 className='text-lg font-semibold mb-3'>Notifications!</h3>
       <Link href={'/advanced-dashboard/alerts'}>Alerts</Link>
    </div>
  )
}

export default Notifications