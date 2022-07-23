import { Session } from '@supabase/supabase-js'
import { Layout } from 'antd'
import type { NextPage } from 'next'
import { useEffect, useState } from 'react'
import { supabase } from '../utils/supabaseClient'
import MNSignIn from '../components/MNSignIn'
import { useRouter } from 'next/router'

const { Content } = Layout

const Home: NextPage = () => {
  const router = useRouter()
  const [session, setSession] = useState<Session | null>()

  useEffect(() => {
    setSession(supabase.auth.session())
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    if (session) router.push('/dashboard')
  }, [session, router])

  return (
    <>
      <Layout>
        <Content style={{ padding: '32px' }}>
            { !session ? <MNSignIn /> : <p>Welcome back! Signing in...</p> }
        </Content>
      </Layout>
    </>
  )
}

export default Home
