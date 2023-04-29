import MoonayContainer from '@/components/moonay-container'
import MoonayCreateNewTabModal from '@/components/moonay-create-new-tab-modal'
import MoonayProfileModal from '@/components/moonay-profile-modal'
import MoonaySignOutButton from '@/components/moonay-sign-out-button'
import MoonayTabCard from '@/components/moonay-tab-card'
import { type MoonayTab } from '@/types'
import {
  Button,
  Grid,
  GridItem,
  useDisclosure
} from '@chakra-ui/react'
import { faPlus, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { createServerSupabaseClient, type Session, type SupabaseClient } from '@supabase/auth-helpers-nextjs'
import { type GetServerSideProps } from 'next'
import React from 'react'

interface DashboardPageProps {
  session?: Session
  tabs?: MoonayTab[]
}

// TODO: Remove `any` type
const getUserTabs = async (
  supabase: SupabaseClient,
  userId: string
): Promise<any> => {
  const { data } =
    await supabase.from('tabs').select('*').eq('owner_id', userId)
  return data
}

export const getServerSideProps: GetServerSideProps = async (context) => {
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

  let tabs = await getUserTabs(supabase, session.user.id)

  tabs = await Promise.all(
    tabs.map(async (tab: MoonayTab): Promise<MoonayTab> => {
      const { data: balance } =
        await supabase.rpc('tab_balance', { tab_id_input: tab.id })
      return {
        ...tab,
        balance
      }
    })
  )

  return {
    props: {
      session,
      tabs
    }
  }
}

const Dashboard = ({ session, tabs }: DashboardPageProps): JSX.Element => {
  const { isOpen, onClose, onOpen } = useDisclosure()
  const {
    isOpen: profileModalIsOpen,
    onClose: profileModalOnClose,
    onOpen: profileModalOnOpen
  } = useDisclosure()

  const TabCards = (): JSX.Element | null => {
    if (tabs == null || tabs?.length < 1) return null

    const cards = tabs?.map((tab) => (
      <GridItem key={`tab-${tab.id}-${tab.name}`}>
        <MoonayTabCard
          balance={tab.balance}
          date={tab.created_at}
          href={`/tab/${tab.id}`}
          name={tab.name}
        />
      </GridItem>
    ))

    return <Grid gap={4} templateColumns="repeat(2, 1fr)">{cards}</Grid>
  }

  return (
    <MoonayContainer>
      <MoonayCreateNewTabModal isOpen={isOpen} onClose={onClose} />
      <MoonayProfileModal isOpen={profileModalIsOpen} onClose={profileModalOnClose} />
      <div className="grid">
        <Button onClick={onOpen}>
          <FontAwesomeIcon icon={faPlus} />&nbsp;Create new tab
        </Button>
      </div>
      <TabCards />
      <div className="grid grid-cols-2 gap-4">
        <MoonaySignOutButton />
        <Button onClick={profileModalOnOpen}>
          <FontAwesomeIcon icon={faUser} />&nbsp;Profile
        </Button>
      </div>
    </MoonayContainer>
  )
}

export default Dashboard
