import MoonayContainer from '@/components/moonay-container'
import MoonayCreateNewTabModal from '@/components/moonay-create-new-tab-modal'
import MoonayTabCard from '@/components/moonay-tab-card'
import { type MoonayTab } from '@/types'
import {
  Button,
  Grid,
  GridItem,
  useDisclosure
} from '@chakra-ui/react'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  createServerSupabaseClient, type Session, type SupabaseClient
} from '@supabase/auth-helpers-nextjs'
import { type GetServerSideProps } from 'next'
import React from 'react'

interface DashboardPageProps {
  session?: Session
  tabs?: MoonayTab[]
}

// TODO: Remove `any` type
const getOwnerTabs = async (
  supabase: SupabaseClient,
  userId: string
): Promise<MoonayTab[]> => {
  const { data, error } = await supabase
    .from('tabs')
    .select('*, tab_users!inner(user_id)')
    .eq('tab_users.user_id', userId)
  console.error(error)
  return data as MoonayTab[]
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

  let tabs = await getOwnerTabs(supabase, session.user.id)

  tabs = await Promise.all(
    tabs?.map(async (tab: MoonayTab): Promise<MoonayTab> => {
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
    <MoonayContainer signedIn={session != null}>
      <MoonayCreateNewTabModal isOpen={isOpen} onClose={onClose} />
      <div className="grid">
        <Button onClick={onOpen}>
          <FontAwesomeIcon icon={faPlus} />&nbsp;Create new tab
        </Button>
      </div>
      <TabCards />
    </MoonayContainer>
  )
}

export default Dashboard
