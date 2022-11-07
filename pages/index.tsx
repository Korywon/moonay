import { Layout, message, Space, Spin } from 'antd'
import type { NextPage } from 'next'
import { useEffect } from 'react'
import MNSignIn from '../components/MNSignIn'
import { useRouter } from 'next/router'
import { useUser } from '@supabase/auth-helpers-react'

const { Content } = Layout

const Home: NextPage = () => {
  const router = useRouter()
  const { user, error } = useUser()

  useEffect(() => {
    if (!router.isReady) return
    if (error) message.error(error?.message)

    const params = new URLSearchParams(router.asPath)
    const type = params.get('type')

    if (type === 'recovery') router.push('/profile')
    else if (user) router.push('/dashboard')
  }, [router, user, error])

  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'grid',
        alignItems: 'center',
        justifyItems: 'center',
      }}
    >
      { !user
        ? <MNSignIn />
        : <Space direction="vertical" style={{ textAlign: 'center' }}>
          <p>Welcome back! Signing in...</p>
          <Spin size="large" />
        </Space>
      }
    </div>
  )
}

export default Home
