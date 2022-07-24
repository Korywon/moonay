import { PostgrestError, Session } from '@supabase/supabase-js'
import { Button, Card, Col, Layout, Row, Space, Typography } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import useCheckSession from '../hooks/useCheckSession'
import { supabase } from '../utils/supabaseClient'

type MNDashboardProps = {
  username?: string;
  status?: number;
  error?: any;
} | null

type DashboardAccount = {
  id: number;
  name: string;
  owner_id: string;
}

export const getServerSideProps = async () => {
  const props: MNDashboardProps = {
    username: ''
  };

  try {
    const { data, error, status } = await supabase
      .from('profiles')
      .select('username')
      .single()

    props.status = status
    if (error) throw error

    console.log(data)

    if (!error) {
      props.username = data?.username
    }
  } catch (error) {
    props.error = error ?? null
    console.error(error)
  } finally {
  }



  return { props }
}

export default function Dashboard (props: MNDashboardProps) {
  const [session, setSession] = useState<Session | null>(supabase.auth.session())
  const router = useRouter()

  const [checkSession] = useCheckSession(session, setSession, router)
  useEffect(() => { checkSession() }, [checkSession])

  // TODO: Get this server side.
  // const [accounts, setAccounts] = useState<DashboardAccount[]>([])
  // async function getAccounts () {
  //   const userId = session?.user?.id
  //   const { data, error, status } = await supabase
  //     .from('accounts')
  //     .select('id, name, owner_id')
  //     .or(`owner_id.eq.${userId}, user_id.eq.${userId}`)

  //   if (data) {
  //     data as DashboardAccount[]
  //     setAccounts(data)
  //   } else {
  //     error as PostgrestError
  //     alert(`${status} ${error.message}`)
  //   }
  // }
  // useEffect(() => { getAccounts() }, [])

  return (
    <Layout>
      <Layout.Content style={{ padding: '32px' }}>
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
          </Card>
          <Card>
            <Row>
              <Col span={12}>
                <Typography.Title level={4}>Accounts</Typography.Title>
              </Col>
              <Col span={12} style={{ textAlign: 'right' }}>
                <Link href="/account/create">
                  <Button
                    style={{ maxWidth: '256px' }}
                    type="primary"
                  >Create account</Button>
                </Link>
              </Col>
            </Row>
            {/* {
              accounts.map((acc) => {
                return (
                  <div key={`account-${acc.id}`}>
                    <Link
                      href={`/account/${acc.id}`}
                    >{acc.name}</Link>
                    <br />
                  </div>
                )
              })
            } */}
          </Card>
          <Card>
            <Typography.Title level={4}>Settings</Typography.Title>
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
      </Layout.Content>
    </Layout>
  )
}
