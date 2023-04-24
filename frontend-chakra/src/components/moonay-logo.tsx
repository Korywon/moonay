import { Heading } from '@chakra-ui/react'
import { faCow } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'

const MoonayLogo = (): JSX.Element => {
  return (
    <Heading as={Link} className="text-green-300" href="/">
      <FontAwesomeIcon icon={faCow} />&nbsp;Moonay
    </Heading>
  )
}

export default MoonayLogo
