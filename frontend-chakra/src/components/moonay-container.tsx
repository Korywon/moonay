import React, { type ReactNode } from 'react'

interface MoonayContainerProps {
  children: ReactNode
}

const MoonayContainer = ({ children }: MoonayContainerProps): JSX.Element => {
  return (
    <div className="flex h-screen">
      <div className="m-auto flex flex-col gap-4">
        { children }
      </div>
    </div>
  )
}

export default MoonayContainer
