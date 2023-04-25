import MoonayContainer from '@/components/moonay-container'
import { Button, Heading } from '@chakra-ui/react'
import { faDoorOpen, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'

export default function Home (): JSX.Element {
  return (
    <MoonayContainer>
      <Heading size="md">
        Keep track of your <span>money</span> with a cute cow tool.
      </Heading>
      <div className="flex gap-2">
        <Button as={Link} colorScheme="green" href="/sign-in">
          <FontAwesomeIcon icon={faDoorOpen} />&nbsp;Sign in
        </Button>
        <Button as={Link} href="/sign-up">
          <FontAwesomeIcon icon={faUserPlus} />&nbsp;Sign up
        </Button>
      </div>
    </MoonayContainer>
  )
}
