import { PostgrestError, Session } from '@supabase/supabase-js'
import { Breadcrumb, Button, Card, Form, Input, Layout } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import useCheckSession from '../../hooks/useCheckSession'
import { supabase } from '../../utils/supabaseClient'

const { Content } = Layout

export default function Create () {
  const [session, setSession] = useState<Session | null>(supabase.auth.session())
  const router = useRouter()
  const [checkSession] = useCheckSession(session, setSession, router)
  useEffect(() => { checkSession() }, [checkSession])

  const [accountName, setAccountName] = useState<string>('')
  const [userId, setUserId] = useState<string>('')
  const [loading] = useState<boolean>()

  async function createAccount () {
    const { data, error, status } = await supabase
      .from('accounts')
      .insert(
        [{ owner_id: session?.user?.id, user_id: userId, name: accountName }],
        { returning: 'representation' },
      )

    if (data) {
      router.push(`/account/${data[0].id}`)
    } else if (error) {
      error as PostgrestError
      alert(`${status} ${error.message}`)
    }
  }

  return (
    <Layout>
      <Content style={{ padding: '32px' }}>
        <Breadcrumb>
          <Breadcrumb.Item>
            <Link href="/dashboard">Dashboard</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Account</Breadcrumb.Item>
          <Breadcrumb.Item>Create</Breadcrumb.Item>
        </Breadcrumb>
        <br />
        <Card style={{ maxWidth: '512px' }}>
          <Form labelCol={{ span: 8 }} style={{ maxWidth: '512px' }}>
            <Form.Item label="Account name">
              <Input
                onChange={(event) => { setAccountName(event?.target.value) }}
                value={accountName}
              />
            </Form.Item>
            <Form.Item label="User ID">
              <Input
                onChange={(event) => { setUserId(event?.target.value) }}
                value={userId}
              />
            </Form.Item>
            <Form.Item style={{ textAlign: 'right' }}>
              <Button
                type="primary"
                disabled={loading}
                onClick={createAccount}
              >
                { loading ? 'Creating...' : 'Create' }
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Content>
    </Layout>
  )
}
