import MoonayContainer from '@/components/moonay-container'
import MoonaySignOutButton from '@/components/moonay-sign-out-button'
import { Button, Heading } from '@chakra-ui/react'
import { faArrowRight, faDoorOpen, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { type Session, createServerSupabaseClient } from '@supabase/auth-helpers-nextjs'
import { type GetServerSideProps } from 'next'
import Link from 'next/link'
import React from 'react'

interface HomePageProps {
  session: Session | null
}

export const getServerSideProps: GetServerSideProps<HomePageProps> = async (
  context
) => {
  const supabase = createServerSupabaseClient(context)
  const { data: { session } } = await supabase.auth.getSession()
  return {
    props: {
      session
    }
  }
}

export default function HomePage ({ session }: HomePageProps): JSX.Element {
  return (
    <MoonayContainer logoHref="/">
      <Heading size="md">
        Keep track of your <span>money</span> with a cute cow tool.
      </Heading>
      <div className="flex gap-2">
        {
          session == null
            ? <>
                <Button as={Link} colorScheme="green" href="/sign-in">
                <FontAwesomeIcon icon={faDoorOpen} />&nbsp;Sign in
                </Button>
                <Button as={Link} href="/sign-up">
                  <FontAwesomeIcon icon={faUserPlus} />&nbsp;Sign up
                </Button>
              </>
            : <>
                <Button as={Link} colorScheme="green" href="/dashboard">
                  <FontAwesomeIcon icon={faArrowRight} />&nbsp;Go to dashboard
                </Button>
                <MoonaySignOutButton redirect="/" />
              </>
        }
      </div>
    </MoonayContainer>
  )
}
