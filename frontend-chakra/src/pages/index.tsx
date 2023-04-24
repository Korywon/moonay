import MoonayLogo from '@/components/moonay-logo'
import { Button, Text } from '@chakra-ui/react'
import { faDoorOpen, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'

export default function Home (): JSX.Element {
  return (
    <div className="flex h-screen">
      <div className="m-auto flex flex-col gap-4">
        <MoonayLogo />
        <Text>
          Keep track of your <span>money</span> with a cute cow tool.
        </Text>
        <div className="flex gap-2">
          <Button as={Link} colorScheme="green" href="/sign-in">
            <FontAwesomeIcon icon={faDoorOpen} />&nbsp;Sign in
          </Button>
          <Button as={Link} href="/sign-up">
            <FontAwesomeIcon icon={faUserPlus} />&nbsp;Sign up
          </Button>
        </div>
      </div>
    </div>
  )
}
