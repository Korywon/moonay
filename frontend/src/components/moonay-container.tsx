import React, { type ReactNode } from 'react'
import MoonayLogo, { DEFAULT_MOONAY_LOGO_HREF } from './moonay-logo'

interface MoonayContainerProps {
  children: ReactNode
  logoHref?: string
  signedIn?: boolean
}

const MoonayContainer = ({
  children,
  logoHref = DEFAULT_MOONAY_LOGO_HREF,
  signedIn = false
}: MoonayContainerProps): JSX.Element => {
  return (
    <div className="flex h-screen m-16">
      <div className="m-auto flex flex-col gap-4">
        <MoonayLogo href={logoHref} signedIn={signedIn} />
        { children }
      </div>
    </div>
  )
}

export default MoonayContainer
