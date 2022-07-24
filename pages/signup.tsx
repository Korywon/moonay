import { LockOutlined, MailOutlined, UserOutlined } from '@ant-design/icons'
import { Button, Card, Form, FormInstance, Input, Layout, Space, Typography } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { supabase } from '../utils/supabaseClient'

export default function SignUp () {
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)
  const [form] = Form.useForm()

  const handleSignUp = async (form: FormInstance) => {
    try {
      setLoading(true)
      const { user, session, error } = await supabase.auth.signUp({
        email: form.getFieldValue('email'),
        password: form.getFieldValue('password')
      })

      if (error) {
        throw error
      } else if (user && session) {
        const { error } = await supabase.from('profiles').insert(
          [{ id: session?.user?.id, username: form.getFieldValue('username') }],
          { returning: 'minimal' },
        )
        if (error) {
          alert(error.message)
        } else {
          router.push('/')
        }
      }
    } catch (error: any) {
      alert(error.error_description || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <Layout.Content>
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
              <Form.Item name="username">
                <Input placeholder="Username" prefix={<UserOutlined />}/>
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
                  <Link href="/">
                    <Button disabled={loading}>Sign in</Button>
                  </Link>
                  <Button
                    type="primary"
                    htmlType="submit"
                    disabled={loading}
                    onClick={(event) => {
                      event.preventDefault()
                      handleSignUp(form)
                    }}
                  >Sign up</Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </Layout.Content>
    </Layout>
  )
}
