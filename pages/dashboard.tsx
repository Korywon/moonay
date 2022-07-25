import { LogoutOutlined, PlusOutlined } from '@ant-design/icons'
import {
  supabaseClient,
  supabaseServerClient,
  withPageAuth,
} from '@supabase/auth-helpers-nextjs'
import { Button, Card, Col, Layout, Row, Space, Typography } from 'antd'
import Image from 'next/image'
import Link from 'next/link'

type MNDashboardProps = {
  username?: string;
  status?: number;
  error?: any;
} | null

export const getServerSideProps = withPageAuth({
  redirectTo: '/',
  async getServerSideProps (context) {
    const { data } = await supabaseServerClient(context)
      .from('profiles')
      .select('username')
      .single()

    return { props: { username: data?.username || '' } }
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
                    <PlusOutlined />Create tab
                  </Button>
                </Link>
              </Col>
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
