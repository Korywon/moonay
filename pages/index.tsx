import { Session } from '@supabase/supabase-js'
import { Layout, message } from 'antd'
import type { NextPage } from 'next'
import { useEffect, useState } from 'react'
import MNSignIn from '../components/MNSignIn'
import { useRouter } from 'next/router'
import { useUser } from '@supabase/auth-helpers-react'
import { supabase } from '../utils/supabaseClient'
import { supabaseClient } from '@supabase/auth-helpers-nextjs'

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
  }, [router, user])

  return (
    <>
      <Layout>
        <Content style={{ padding: '32px' }}>
          { !user ? <MNSignIn /> : <p>Welcome back! Signing in...</p> }
        </Content>
      </Layout>
    </>
  )
}

export default Home
