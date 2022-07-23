import { Breadcrumb, Button, Card, Form, Input, Layout, Space } from 'antd'
import Link from 'next/link'
import { useState } from 'react'

const { Content, Header } = Layout

export default function Create () {
  const [loading] = useState<boolean>()

  return (
    <Layout>
      <Content style={{ padding: '32px' }}>
        <Breadcrumb>
          <Breadcrumb.Item><Link href="/">Home</Link></Breadcrumb.Item>
          <Breadcrumb.Item>Account</Breadcrumb.Item>
          <Breadcrumb.Item>Create</Breadcrumb.Item>
        </Breadcrumb>
        <br />
        <Card style={{ maxWidth: '512px'}}>
          <Form labelCol={{ span: 8 }} style={{ maxWidth: '512px' }}>
            <Form.Item label="Account name">
              <Input />
            </Form.Item>
            <Form.Item label="Starting balance" name="start">
              <Input />
            </Form.Item>
            <Form.Item style={{ textAlign: 'right' }}>
              <Button type="primary" disabled={loading}>
                { loading ? 'Creating...' : 'Create' }
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Content>
    </Layout>
  )
}
