
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { IdcardOutlined, LoadingOutlined, PlusOutlined } from '@ant-design/icons'
import { supabaseClient } from '@supabase/auth-helpers-nextjs'
import { useUser } from '@supabase/auth-helpers-react'
import { PostgrestError } from '@supabase/supabase-js'
import { Breadcrumb, Button, Card, Input, Layout, message } from 'antd'
import Form from 'antd/lib/form'
const { Content } = Layout

export default function Create () {
  const { user } = useUser()
  const router = useRouter()
  const [form] = Form.useForm()
  const [creating] = useState<boolean>()

  async function createTab () {
    const tabName = form.getFieldValue('tabName')
    const { data, error, status } = await supabaseClient
      .from('tabs')
      .insert(
        [{ owner_id: user?.id, name: tabName }],
        { returning: 'representation' },
      )

    if (data) {
      router.push(`/tab/${data[0].id}`)
    } else if (error) {
      error as PostgrestError
      message.error(`${status} ${error.message}`)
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
          <Form
            form={form}
            labelCol={{ span: 8 }}
            style={{ maxWidth: '512px' }}
          >
            <Form.Item name="tabName">
              <Input placeholder="Tab name" prefix={<IdcardOutlined />}/>
            </Form.Item>
            <Form.Item style={{ textAlign: 'right' }}>
              <Button
                type="primary"
                disabled={creating}
                onClick={createTab}
              >
                { creating
                  ? <><LoadingOutlined />{' '}Creating...</>
                  : <><PlusOutlined />{' '}Create</>
                }
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Content>
    </Layout>
  )
}
