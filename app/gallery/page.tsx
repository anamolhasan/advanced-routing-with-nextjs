import Link from 'next/link'
import React from 'react'

const GalleryPage = () => {
  return (
    <div>
        <h1>Gallery Page</h1>
        <Link className='p-2 border ' href={'/gallery/photos'}>Go to Photo</Link>
        <Link className='p-2 border ' href={'/image/123'}>Go to Photo</Link>
    </div>
  )
}

export default GalleryPage