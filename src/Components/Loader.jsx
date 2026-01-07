import React from 'react'

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <span className="loading loading-spinner loading-lg text-primary"></span>
    </div>
  )
}

export default Loader