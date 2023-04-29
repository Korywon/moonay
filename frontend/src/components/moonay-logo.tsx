import { Button, ButtonGroup, Heading, useColorMode } from '@chakra-ui/react'
import { faCow, faMoon, faSun } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'
import MoonaySignOutButton from './moonay-sign-out-button'

interface MoonayLogoProps {
  href?: string
}

export const DEFAULT_MOONAY_LOGO_HREF = '/dashboard'

const MoonayLogo = ({
  href = DEFAULT_MOONAY_LOGO_HREF
}: MoonayLogoProps): JSX.Element => {
  const { colorMode, toggleColorMode } = useColorMode()
  return (
    <div className="flex">
      <Heading as={Link} className="flex-1 text-green-300" href={href}>
        <FontAwesomeIcon icon={faCow} />&nbsp;Moonay
      </Heading>
      <ButtonGroup>
        <Button onClick={toggleColorMode}>
          <FontAwesomeIcon icon={colorMode === 'light' ? faMoon : faSun} />
        </Button>
        <MoonaySignOutButton minify />
      </ButtonGroup>
    </div>
  )
}

export default MoonayLogo
