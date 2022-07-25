import { supabaseClient } from '@supabase/auth-helpers-nextjs'
import { useUser } from '@supabase/auth-helpers-react'
import { PostgrestError } from '@supabase/supabase-js'
import { Breadcrumb, Button, Card, Form, Input, Layout } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import useCheckSession from '../../hooks/useCheckSession'
import { supabase } from '../../utils/supabaseClient'

const { Content } = Layout

export default function Create () {
  const { user } = useUser()
  const router = useRouter()


  const [tabName, setTabName] = useState<string>('')
  const [userId, setUserId] = useState<string>('')
  const [loading] = useState<boolean>()

  async function createTab () {
    const { data, error, status } = await supabaseClient
      .from('tabs')
      .insert(
        [{ owner_id: user?.id, user_id: userId, name: tabName }],
        { returning: 'representation' },
      )

    if (data) {
      router.push(`/tab/${data[0].id}`)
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
          <Breadcrumb.Item>Tab</Breadcrumb.Item>
          <Breadcrumb.Item>Create</Breadcrumb.Item>
        </Breadcrumb>
        <br />
        <Card style={{ maxWidth: '512px' }}>
          <Form labelCol={{ span: 8 }} style={{ maxWidth: '512px' }}>
            <Form.Item label="Tab name">
              <Input
                onChange={(event) => { setTabName(event?.target.value) }}
                value={tabName}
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
                onClick={createTab}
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
