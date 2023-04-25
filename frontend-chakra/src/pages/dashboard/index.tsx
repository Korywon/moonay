import MoonayContainer from '@/components/moonay-container'
import MoonayCreateNewTabModal from '@/components/moonay-create-new-tab-modal'
import MoonayProfileModal from '@/components/moonay-profile-modal'
import MoonayTabCard from '@/components/moonay-tab-card'
import {
  Button,
  Grid,
  GridItem,
  useDisclosure,
  useToast
} from '@chakra-ui/react'
import { faDoorOpen, faPlus, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  createServerSupabaseClient,
  type Session
} from '@supabase/auth-helpers-nextjs'
import { useSupabaseClient } from '@supabase/auth-helpers-react'
import { type GetServerSideProps } from 'next'
import Link from 'next/link'
import router from 'next/router'
import React from 'react'

interface DashboardPageProps {
  session?: Session
}

export const getServerSideProps: GetServerSideProps = async (
  context
) => {
  const supabase = createServerSupabaseClient(context)
  const {
    data: { session }
  } = await supabase.auth.getSession()

  if (session == null) {
    return {
      redirect: {
        destination: '/sign-in',
        permanent: false
      }
    }
  }

  return {
    props: { session }
  }
}

const Dashboard = ({ session }: DashboardPageProps): JSX.Element => {
  const { isOpen, onClose, onOpen } = useDisclosure()
  const {
    isOpen: profileModalIsOpen,
    onClose: profileModalOnClose,
    onOpen: profileModalOnOpen
  } = useDisclosure()
  const supabase = useSupabaseClient()
  const signOut = (): void => {
    supabase.auth.signOut().then(async () => {
      toast({
        title: 'Goodbye',
        description: 'See you later, space cowboy.',
        status: 'success',
        isClosable: true
      })
      await router.push('/sign-in')
    }).catch((error) => {
      console.error(error.name, error.message)
      toast({
        title: 'Uh oh',
        description: 'Unable to sign out of your account',
        status: 'error',
        isClosable: true
      })
    })
  }
  const toast = useToast()

  return (
    <MoonayContainer>
      <MoonayCreateNewTabModal isOpen={isOpen} onClose={onClose} />
      <MoonayProfileModal isOpen={profileModalIsOpen} onClose={profileModalOnClose} />
      <div className="grid">
        <Button onClick={onOpen}>
          <FontAwesomeIcon icon={faPlus} />&nbsp;Create new tab
        </Button>
      </div>
      <Grid gap={4} templateColumns="repeat(2, 1fr)">
        <GridItem>
          <MoonayTabCard balance={420.69} date="2069-04-20" name={'funny league fund'} />
        </GridItem>
        <GridItem>
          <MoonayTabCard balance={320.22} date="2069-04-20" name={'dead goblin stuff'}/>
        </GridItem>
        <GridItem>
          <MoonayTabCard balance={514.23} date="2142-01-01" name={'chipmunk fund'} />
        </GridItem>
      </Grid>
      <div className="grid grid-cols-2 gap-4">
        <Button colorScheme="red" onClick={signOut}>
          <FontAwesomeIcon icon={faDoorOpen} />&nbsp;Sign out
        </Button>
        <Button onClick={profileModalOnOpen}>
          <FontAwesomeIcon icon={faUser} />&nbsp;Profile
        </Button>
      </div>
    </MoonayContainer>
  )
}

export default Dashboard
