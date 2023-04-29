import { Button, type ButtonProps, useToast } from '@chakra-ui/react'
import { faDoorOpen } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useSupabaseClient } from '@supabase/auth-helpers-react'
import router from 'next/router'
import React from 'react'

export interface MoonaySignOutButtonProps extends ButtonProps {
  minify?: boolean
  redirect?: string
}

const MoonaySignOutButton = ({
  minify = false,
  redirect = '/sign-in'
}: MoonaySignOutButtonProps): JSX.Element => {
  const supabase = useSupabaseClient()
  const signOut = (): void => {
    supabase.auth.signOut().then(async () => {
      toast({
        title: 'Goodbye 👋',
        description: 'See you later, space cowboy.',
        status: 'success',
        isClosable: true
      })
      if (redirect != null) await router.push(redirect)
    }).catch((error) => {
      console.error(error.name, error.message)
      toast({
        title: 'Uh oh 😭',
        description: 'Unable to sign out of your account',
        status: 'error',
        isClosable: true
      })
    })
  }
  const toast = useToast()

  return (
    <Button colorScheme="red" onClick={signOut}>
      <FontAwesomeIcon icon={faDoorOpen} />&nbsp;{minify ? '' : 'Sign out'}
    </Button>
  )
}

export default MoonaySignOutButton
