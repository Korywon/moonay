import { Button, ButtonGroup, Heading, useColorMode, useDisclosure } from '@chakra-ui/react'
import { faCow, faMoon, faSun, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'
import MoonaySignOutButton from './moonay-sign-out-button'
import MoonayProfileModal from './moonay-profile-modal'

interface MoonayLogoProps {
  href?: string
  signedIn?: boolean
}

export const DEFAULT_MOONAY_LOGO_HREF = '/dashboard'

const MoonayLogo = ({
  href = DEFAULT_MOONAY_LOGO_HREF,
  signedIn = false
}: MoonayLogoProps): JSX.Element => {
  const { colorMode, toggleColorMode } = useColorMode()
  const {
    isOpen: profileModalIsOpen,
    onClose: profileModalOnClose,
    onOpen: profileModalOnOpen
  } = useDisclosure()

  return (
    <div className="flex">
      <MoonayProfileModal isOpen={profileModalIsOpen} onClose={profileModalOnClose} />
      <Heading as={Link} className="flex-1 mr-32 text-green-300" href={href}>
        <FontAwesomeIcon icon={faCow} />&nbsp;Moonay
      </Heading>
      <ButtonGroup>
        <Button onClick={toggleColorMode}>
          <FontAwesomeIcon icon={colorMode === 'light' ? faMoon : faSun} />
        </Button>
        { signedIn && (
            <>
              <Button onClick={profileModalOnOpen}>
                <FontAwesomeIcon icon={faUser} />
              </Button>
              <MoonaySignOutButton minify />
            </>
        )}
      </ButtonGroup>
    </div>
  )
}

export default MoonayLogo
