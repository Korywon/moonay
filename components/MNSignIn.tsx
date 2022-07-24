import { LockOutlined, MailOutlined } from '@ant-design/icons'
import { Button, Card, Form, FormInstance, Input, Space, Typography } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '../utils/supabaseClient'

export default function MNSignIn () {
  const [loading, setLoading] = useState<boolean>(false)
  const [email, setEmail] = useState<string>('')
  const [form] = Form.useForm()

  const handleLogin = async (form: FormInstance) => {
    try {
      setLoading(true)
      const { error } = await supabase.auth.signIn({
        email: form.getFieldValue('email'),
        password: form.getFieldValue('password')
      })
      if (error) throw error
    } catch (error: any) {
      alert(error.error_description || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'grid', placeItems: 'center', height: '100%' }}>
      <Card style={{ minWidth: '400px', maxWidth: '512px' }}>
        <Typography.Title style={{ textAlign: 'center', padding: '16px' }}>
          <span>
            Moonay
            {' '}
            <Image src={'/cow.png'} alt="cow" width={32} height={32} />
          </span>
        </Typography.Title>
        <Form form={form}>
          <Form.Item name="email">
            <Input
              placeholder="Email"
              type="email"
              prefix={<MailOutlined />}
            />
          </Form.Item>
          <Form.Item name="password">
            <Input
              placeholder="Your password"
              prefix={<LockOutlined />}
              type="password"
            />
          </Form.Item>
          <Form.Item style={{ textAlign: 'right' }}>
            <Space>
              <Link href="/signup">
                <Button disabled={loading}>Sign up</Button>
              </Link>
              <Button
                type="primary"
                htmlType="submit"
                disabled={loading}
                onClick={(event) => {
                  event.preventDefault()
                  handleLogin(form)
                }}
              >Sign in</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}
