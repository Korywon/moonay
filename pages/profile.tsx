import { Session } from '@supabase/supabase-js'
import { Breadcrumb, Button, Card, Form, Input, Layout } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import useCheckSession from '../hooks/useCheckSession'
import { supabase } from '../utils/supabaseClient'

const { Content } = Layout

type ProfileProps = {
  username: string;
  error: any;
  status: number,
}

export const getServerSideProps = async () => {
  const props: ProfileProps = {
    username: '',
    error: null,
    status: 0,
  }

  const { data, error, status } = await supabase
    .from('profiles')
    .select('username')
    .single()

  props.error = error
  props.status = status
  props.username = data?.username

  return { props }
}

export default function Profile (props: ProfileProps) {
  const [session, setSession] = useState<Session | null>(supabase.auth.session())
  const router = useRouter()
  const [checkSession] = useCheckSession(session, setSession, router)
  useEffect(() => { checkSession() }, [checkSession])

  const [form] = Form.useForm()
  const [username, setUsername] = useState<string>(props.username)
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    form.setFieldsValue({
      username: props.username,
      email: session?.user?.email,
    })
  }, [form, session, props])

  async function updateProfile (username: string) {
    try {
      setLoading(true)
      const user = supabase.auth.user()

      const updates = {
        id: user?.id,
        username,
      }

      const { error } = await supabase.from('profiles').upsert(updates)

      if (error) {
        throw error
      }
    } catch (error: any) {
      alert(error?.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <Content style={{ padding: '32px' }}>
        <Breadcrumb>
          <Breadcrumb.Item>
            <Link href="/dashboard">Dashboard</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Profile</Breadcrumb.Item>
        </Breadcrumb>
        <br />
        <Card style={{ maxWidth: '512px' }}>
          <Form form={form} labelCol={{ span: 4 }}>
            <Form.Item label="ID">
              <Input value={session?.user?.id} disabled />
            </Form.Item>
            <Form.Item label="Email">
              <Input value={session?.user?.email} disabled />
            </Form.Item>
            <Form.Item label="Username" name="username">
              <Input
                onChange={(event) => setUsername(event.target.value)}
                value={username}
              />
            </Form.Item>
            <Form.Item style={{ textAlign: 'right' }}>
              <Button
                type="primary"
                danger
                onClick={() => supabase.auth.signOut()}
              >Sign out</Button>
              {' '}
              <Button
                type="primary"
                disabled={loading}
                onClick={() => updateProfile(username)}
              >
                { loading ? 'Updating...' : 'Update' }
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Content>
    </Layout>
  )
}
