import MoonayContainer from '@/components/moonay-container'
import MoonayNewChangeModal from '@/components/moonay-new-change-modal'
import {
  type MoonayTabUser,
  type MoonayTab,
  type MoonayTabChange
} from '@/types'
import {
  Button,
  Heading,
  Stat,
  StatHelpText,
  StatLabel,
  StatNumber,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Table,
  TableContainer,
  Tabs,
  Tbody,
  Td,
  Th,
  Tr,
  useDisclosure
} from '@chakra-ui/react'
import {
  faCrown,
  faGear,
  faMoneyBill,
  faPlus,
  faUser,
  faUsers
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs'
import { type GetServerSideProps } from 'next'
import React from 'react'

interface TabIdPageProps {
  balance: number
  tab: MoonayTab
  tabChanges: MoonayTabChange[]
  tabUsers: MoonayTabUser[]
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tabId = context?.params?.tabId
  const supabase = createServerSupabaseClient(context)

  const { data: { user } } = await supabase.auth.getUser()
  const { data: tabUser } = await supabase
    .from('tab_users')
    .select('*')
    .eq('user_id', user?.id as string)
    .eq('tab_id', tabId as string)
    .single()

  if (tabUser == null || tabUser.length < 1) {
    return {
      redirect: {
        destination: '/404',
        permanent: false
      }
    }
  }

  const { data: tab } =
    await supabase.from('tabs').select('*').eq('id', tabId).single()
  const { data: balance } =
    await supabase.rpc('tab_balance', { tab_id_input: tab?.id })
  const { data: tabChanges } = await supabase
    .from('tab_changes')
    .select('id, amount, created_at, name, profiles(username)')
    .eq('tab_id', tabId)
    .order('created_at', { ascending: false })
  const { data: tabUsers } = await supabase
    .from('tab_users')
    .select('id, tab_id, user_id, user_type, profiles(id, username)')
    .eq('tab_id', tabId as string)

  return {
    props: {
      balance,
      tab,
      tabChanges,
      tabUsers
    }
  }
}

const TabIdPage = ({
  balance, tab, tabChanges, tabUsers
}: TabIdPageProps): JSX.Element | null => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const changeRows = tabChanges?.map((change: MoonayTabChange) =>
    <Tr key={`tab-change-${change.id}`}>
      <Td>{change.name}</Td>
      <Td color={change.amount < 0 ? 'red' : 'green'}>
        {change.amount.toFixed(2)}
      </Td>
      <Td>{change.profiles?.username}</Td>
      <Td>{new Date(change.created_at).toLocaleDateString()}</Td>
    </Tr>
  )

  return (
    <MoonayContainer signedIn>
      <Heading size="md">{tab?.name}</Heading>
      <Tabs colorScheme="green">
        <TabList>
          <Tab>
            <FontAwesomeIcon icon={faMoneyBill} />&nbsp;Changes
          </Tab>
          <Tab>
            <FontAwesomeIcon icon={faUsers} />&nbsp;Users
          </Tab>
          <Tab>
            <FontAwesomeIcon icon={faGear} />&nbsp;Settings
          </Tab>
        </TabList>
        <TabPanels>
          <TabPanel className="flex flex-col">
            <MoonayNewChangeModal
              isOpen={isOpen}
              onClose={onClose}
              tabId={tab?.id}
            />
            <Stat className="flex-none">
              <StatLabel>Balance</StatLabel>
              <StatNumber color={balance <= 0 ? 'red' : 'green'}>
                {balance < 0 && '-'}${Math.abs(balance).toFixed(2)}</StatNumber>
              <StatHelpText></StatHelpText>
            </Stat>
            <Button onClick={onOpen}>
              <FontAwesomeIcon icon={faPlus} />&nbsp;Add
            </Button>
            <TableContainer>
              <Table variant="striped">
                <Tbody>
                  <Tr>
                    <Th>Name</Th>
                    <Th>Amount</Th>
                    <Th>Username</Th>
                    <Th>Created at</Th>
                  </Tr>
                  {changeRows}
                </Tbody>
              </Table>
            </TableContainer>
          </TabPanel>
          <TabPanel>
            {
              tabUsers.map((tabUser: MoonayTabUser) => (
                <p key={tabUser.id}>
                  <FontAwesomeIcon icon={tabUser.user_type === 'owner' ? faCrown : faUser} />
                  &nbsp;
                  {tabUser.profiles?.username}
                </p>
              ))
            }
          </TabPanel>
          <TabPanel>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </MoonayContainer>
  )
}

export default TabIdPage
