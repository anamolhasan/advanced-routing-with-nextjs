import React from 'react'

type Props = {
    params: Promise<{id:string}>
}

const FeedDetails = async({params}:Props) => {
    const {id} = await params
  return (
    <div>Feed Detail ${id}</div>
  )
}

export default FeedDetails