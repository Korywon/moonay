import { Button, Heading, useColorMode } from '@chakra-ui/react'
import { faCow, faMoon, faSun } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'

const MoonayLogo = (): JSX.Element => {
  const { colorMode, toggleColorMode } = useColorMode()
  return (
    <div className="flex">
      <Heading as={Link} className="flex-1 text-green-300" href="/">
        <FontAwesomeIcon icon={faCow} />&nbsp;Moonay
      </Heading>
      <Button className="flex-none" onClick={toggleColorMode}>
        <FontAwesomeIcon
          icon={colorMode === 'light' ? faMoon : faSun}
        />
      </Button>
    </div>
  )
}

export default MoonayLogo
