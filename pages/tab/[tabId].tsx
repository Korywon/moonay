import { PlusOutlined } from '@ant-design/icons'
import {
  getUser,
  supabaseClient,
  withPageAuth,
} from '@supabase/auth-helpers-nextjs'
import { useUser } from '@supabase/auth-helpers-react'
import { PostgrestError, User } from '@supabase/supabase-js'
import {
  Breadcrumb,
  Button,
  Card,
  Col,
  Form,
  Input,
  InputNumber,
  Layout,
  message,
  Modal,
  Row,
  Tabs,
  Typography,
} from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import MNSignOut from '../../components/MNSignOut'
import MNTableChanges, {
  MNTableChangesData,
} from '../../components/MNTableChanges'
import { supabase } from '../../utils/supabaseClient'

const { Title } = Typography
const { Content } = Layout

type TabData = {
  name: string;
  owner_id: string;
  owner_profile: {
    username: string;
  };
  created_at: string;
} | null;

type TabChangeData = {
  name: string;
  status: string;
  amount: number;
  profiles: {
    username: string;
  };
  created_at: string;
}

type TabUser = {
  profiles: {
    user_id: string;
    username: string;
  };
}

const getTab = async (user: User, tabId: number) => {
  const { data, error, status } = await supabaseClient
    .from('tabs')
    .select('name, owner_id, owner_profile:profiles!tabs_owner_id_fkey(username), created_at')
    .or(`owner_id.eq.${user?.id}`)
    .eq('id', tabId)
    .single()
  return { data, error, status }
}

const getTabChanges = async (tabId: number) => {
  const { data, error, status } = await supabaseClient
    .from('tab_changes')
    .select('name, amount, created_at, profiles(username)')
    .eq('tab_id', tabId)
    .order('created_at', { ascending: false })
  return { data, error, status }
}

const getTabUsers = async (tabId: number) => {
  const { data, error, status } = await supabaseClient
    .from('tab_users')
    .select('user_id, profiles(username)')
    .eq('tab_id', tabId)
  return { data, error, status }
}

export const getServerSideProps = withPageAuth({
  redirectTo: '/',
  async getServerSideProps (context) {
    const { user } = await getUser(context)
    const { tabId } = context.query as any

    const tabIdNum = Number.parseInt(tabId)

    const { data: tab } = await getTab(user, tabIdNum)
    const { data: tabChanges } = await getTabChanges(tabIdNum)
    const { data: tabUsers } = await getTabUsers(tabIdNum)

    return {
      props: {
        tab,
        tabChanges,
        tabUsers,
      },
    }
  },
})

export default function Tab (
  props: {
    tab: TabData,
    tabChanges: TabChangeData[],
    tabUsers: TabUser[],
  },
) {
  const { user } = useUser()
  const router = useRouter()
  const { tabId } = router.query

  // Calculates the balance for each change.
  const [balances, setBalances] = useState<number[]>([])
  useEffect(() => {
    if (router.isReady && props?.tabChanges?.length > 0) {
      const amounts = props.tabChanges.map(obj => obj.amount).reverse()
      const balances: number[] = []
      amounts.forEach((amt, i) => {
        if (i === 0) balances.push(amt)
        else balances.push(amt + balances[i - 1])
      })

      setBalances(balances.reverse())
    }
  }, [router.isReady, props])

  const [form] = Form.useForm()
  const [modalVisible, setModalVisible] = useState<boolean>(false)
  const handleModalOk = async () => {
    const newData = {
      tab_id: tabId,
      user_id: user?.id,
      name: form.getFieldValue('name'),
      amount: form.getFieldValue('amount'),
    }
    const { error, status } = await supabaseClient
      .from('tab_changes')
      .insert([newData])

    if (error) {
      error as PostgrestError
      message.error(`${status} ${error.message}`)
    }
    setModalVisible(false)
    router.replace(router.asPath)
  }

  const [addUserForm] = Form.useForm()
  const [addUserModalVisible, setAddUserModalVisible] = useState<boolean>(false)
  const addUser = async () => {
    const username: string = addUserForm.getFieldValue('username')

    if (!username || username?.length < 0) {
      message.error('Username can not be blank')
      return
    }

    const {
      data: userData,
      error: userError,
    } = await supabaseClient
      .from('profiles')
      .select()
      .eq('username', username)
      .single()

    if (userError) {
      userError as PostgrestError
      message.error(`${username} does not exist`)
      return
    }

    const newTabUser = {
      tab_id: tabId,
      user_id: userData?.id,
    }

    const { error, status } = await supabaseClient
      .from('tab_users')
      .insert([newTabUser])

    if (error) {
      error as PostgrestError
      message.error('Unable to add user to tab')
      console.error(`${status} ${error.message}`)
      return
    }

    setAddUserModalVisible(false)
    router.replace(router.asPath)
  }

  return (
    <>
      <Modal
        title="Create new change"
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        visible={modalVisible}
      >
        <Form form={form} labelCol={{ span: 8 }}>
          <Form.Item label="Change name" name="name">
            <Input />
          </Form.Item>
          <Form.Item label="Change amount" name="amount">
            <InputNumber step="0.01" />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title="Add new user"
        onOk={addUser}
        onCancel={() => setAddUserModalVisible(false)}
        visible={addUserModalVisible}
      >
        <Form form={addUserForm} labelCol={{ span: 8 }}>
          <Form.Item label="Username" name="username">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
      <Layout>
        <Content style={{ padding: '32px' }}>
          <Breadcrumb>
            <Breadcrumb.Item>
              <Link href="/dashboard">Dashboard</Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>Tab</Breadcrumb.Item>
            <Breadcrumb.Item>{props?.tab?.name ?? 'null'}</Breadcrumb.Item>
          </Breadcrumb>
          <br />
          <Card>
            <Tabs>
              <Tabs.TabPane tab="Changes" key="tabpane-changes">
                <Title>{props?.tab?.name ?? 'null'}</Title>
                <br />
                <Title level={4}>Balance</Title>
                <Row>
                  <Col span={12}>
                    ${props?.tabChanges?.reduce((accumulator, change) => {
                    return accumulator + change.amount
                  }, 0)}
                  </Col>
                  <Col span={12} style={{ textAlign: 'right' }}>
                    <Button
                      type="primary"
                      onClick={() => { setModalVisible(true) }}
                    >
                      <PlusOutlined />{' '}Create change
                    </Button>
                  </Col>
                </Row>
                <br />
                <MNTableChanges
                  data={props?.tabChanges?.map((change, index) => {
                    return {
                      key: index,
                      name: change.name,
                      amount: change.amount,
                      balance: balances[index],
                      username: change.profiles.username,
                      createdAt: new Date(change.created_at).toLocaleString(),
                    }
                  }) as MNTableChangesData[]}
                />
              </Tabs.TabPane>
              <Tabs.TabPane tab="Users" key="tabpane-users">
                <Row>
                  <Col span={12}>
                    <Title>Users</Title>

                  </Col>
                  <Col span={12} style={{ textAlign: 'right' }}>
                    <Button
                      type="primary"
                      onClick={() => { setAddUserModalVisible(true) }}
                    >
                      <PlusOutlined />{' '}Add user
                    </Button>
                  </Col>
                </Row>
                <Row>
                  <Col span={12}>
                    {props?.tab?.owner_profile?.username ?? 'null'} (owner)
                    {props?.tabUsers?.map((user, index) => {
                      const username = user?.profiles?.username
                      return <p key={`${username}-${index}`}>{username}</p>
                    })}
                  </Col>
                </Row>
              </Tabs.TabPane>
            </Tabs>
          </Card>
          <br />
          <MNSignOut />
        </Content>
      </Layout>
    </>
  )
}
