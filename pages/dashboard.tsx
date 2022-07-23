import { Session } from '@supabase/supabase-js'
import { Button, Card, Col, Layout, Row, Space, Typography } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import useCheckSession from '../hooks/useCheckSession'
import { supabase } from '../utils/supabaseClient'

const { Content } = Layout
const { Title } = Typography

type MNDashboardProps = {
  username?: string;
  status?: number;
  error?: any;
} | null

export const getServerSideProps = async () => {
  const props: MNDashboardProps = {
    username: '',
    error: undefined,
    status: 0
  }

  const { data, error, status } = await supabase
    .from('profiles')
    .select('username')
    .single()

  props.error = error ?? null
  props.status = status
  props.username = data?.username

  return { props }
}

export default function Dashboard (props: MNDashboardProps) {
  const [session, setSession] = useState<Session | null>(supabase.auth.session())
  const router = useRouter()

  const [checkSession] = useCheckSession(session, setSession, router)
  useEffect(() => { checkSession() }, [checkSession])

  return (
    <Layout>
      <Content style={{ padding: '32px' }}>
        <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
          <Card>
            <Typography.Title>
              <span>
                Moonay
                {' '}
                <Image src={'/cow.png'} alt="cow" width={32} height={32} />
              </span>
            </Typography.Title>
            <p>Welcome{` ${props?.username}`}!</p>
            <Row>
              <Col span={12}><Title level={4}>Accounts</Title></Col>
              <Col span={12} style={{ textAlign: 'right' }}>
                <Link href="/account/create">
                  <Button
                    style={{ maxWidth: '256px' }}
                    type="primary"
                  >Create account</Button>
                </Link>
              </Col>
            </Row>
            <Link href="/account/1234">Account #1234</Link>
          </Card>
          <Card>
            <Title level={4}>Settings</Title>
            <Link href="/profile">Profile</Link><br/>
          </Card>
          <Card>
            <Button
              type="primary"
              onClick={() => supabase.auth.signOut()}
              style={{ maxWidth: '256px' }}
              danger
            >Sign out</Button>
          </Card>
        </Space>
      </Content>
    </Layout>
  )
}
