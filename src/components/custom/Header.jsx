import React from 'react'
import { Button } from '../ui/Button'

const Header = () => {
  return (
    <div className="p-3 shadow-sm flex items-center justify-between px-5">
      {/* Left: Logo */}
      <img src="/logo.svg" alt="logo" />

      {/* Center: Title */}
      <div className="text-sm font-medium text-center flex-1">
        LIVE.LIFE.ENJOY
      </div>

      {/* Right: Sign In */}
      <Button>Sign In</Button>
    </div>
  )
}

export default Header

