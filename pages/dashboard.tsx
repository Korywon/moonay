import { LogoutOutlined, PlusOutlined } from '@ant-design/icons'
import {
  getUser,
  supabaseClient,
  supabaseServerClient,
  withPageAuth,
} from '@supabase/auth-helpers-nextjs'
import { Button, Card, Col, Layout, Row, Space, Typography } from 'antd'
import { GetServerSidePropsContext, NextApiRequest, NextApiResponse } from 'next'
import Image from 'next/image'
import Link from 'next/link'

type MNDashboardProps = {
  username?: string;
  tabs?: any[];
  userTabs?: any[];
} | null

const getUsername = async (
  context: GetServerSidePropsContext | {
    req: NextApiRequest;
    res: NextApiResponse;
  },
) => {
  const { user } = await getUser(context)
  const { data } = await supabaseServerClient(context)
    .from('profiles')
    .select('username')
    .eq('id', user?.id)
    .single()

  return data?.username
}

const getTabs = async (context: any) => {
  const { user } = await getUser(context)
  const { data } = await supabaseServerClient(context)
    .from('tabs')
    .select('id,name')
    .eq('owner_id', user?.id)

  return data
}

const getUserTabs = async (context: any) => {
  const { user } = await getUser(context)
  const { data } = await supabaseServerClient(context)
    .from('tab_users')
    .select('tab_id,user_id,tabs(name)')
    .eq('user_id', user?.id)

  return data
}

export const getServerSideProps = withPageAuth({
  redirectTo: '/',
  async getServerSideProps (context) {
    const username = await getUsername(context)

    if (!username) return { redirect: { destination: '/profile' }, props: { } }

    const tabs = await getTabs(context)
    const userTabs = await getUserTabs(context)

    return {
      props: {
        username: username || '',
        tabs: tabs || '',
        userTabs: userTabs || '',
      },
    }
  },
})

export default function Dashboard (props: MNDashboardProps) {
  return (
    <Layout>
      <Layout.Content style={{ padding: '32px' }}>
        <Space direction="vertical">
          <Card>
            <Typography.Title>
              <span>
                Moonay
                {' '}
                <Image src={'/cow.png'} alt="cow" width={32} height={32} />
              </span>
            </Typography.Title>
            <p>Welcome{props?.username ? ` ${props?.username}` : ''}!</p>
          </Card>
          <Card>
            <Row>
              <Col span={12}>
                <Typography.Title level={4}>Tabs</Typography.Title>
              </Col>
              <Col span={12} style={{ textAlign: 'right' }}>
                <Link href="/tab/create">
                  <Button
                    style={{ maxWidth: '256px' }}
                    type="primary"
                  >
                    <PlusOutlined />{' '}Create tab
                  </Button>
                </Link>
              </Col>

            <ol>
              { props?.tabs
                ? props?.tabs?.map((tab, index) => {
                  return (
                  <li key={`${index}-${tab.id}-${tab.name}`}>
                    <Link href={`/tab/${tab.id}`}>{tab.name}</Link>
                  </li>
                  )
                })
                : <></>
              }
              {
                props?.userTabs
                  ? props?.userTabs?.map((tab, index) => {
                    return (
                  <li key={`${index}-${tab.tab_id}-${tab.tabs.name}`}>
                    <Link href={`/tab/${tab.tab_id}`}>{tab.tabs.name}</Link>
                  </li>
                    )
                  })
                  : <></>
              }
            </ol>
            </Row>
          </Card>
          <Card>
            <Typography.Title level={4}>Settings</Typography.Title>
            <Link href="/profile">Profile</Link><br />
          </Card>
          <Card>
            <Button
              type="primary"
              htmlType="submit"
              onClick={() => supabaseClient.auth.signOut()}
              style={{ maxWidth: '256px' }}
              danger
            >
              <LogoutOutlined />Sign out
            </Button>
          </Card>
        </Space>
      </Layout.Content>
    </Layout>
  )
}
