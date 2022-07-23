import { Button, Card, Form, Input, Typography } from 'antd'
import Image from 'next/image'
import { useState } from 'react'
import { supabase } from '../utils/supabaseClient'

export default function MNSignIn () {
  const [loading, setLoading] = useState<boolean>(false)
  const [email, setEmail] = useState<string>('')

  const handleLogin = async (email: string) => {
    try {
      setLoading(true)
      const { error } = await supabase.auth.signIn({ email })
      if (error) throw error
      alert('Check your email for the login link!')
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
        <Form>
          <Form.Item labelCol={{ span: 4 }} label="Email" name="email">
            <Input
              placeholder="Your email"
              value={email}
              type="email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Item>
          <Form.Item style={{ textAlign: 'center' }}>
            <Button
              type="primary"
              htmlType="submit"
              disabled={loading}
              onClick={(event) => {
                event.preventDefault()
                handleLogin(email)
              }}
            >Send magic link</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}
