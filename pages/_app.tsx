import 'antd/dist/antd.css'
import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { UserProvider } from '@supabase/auth-helpers-react'
import { supabaseClient } from '@supabase/auth-helpers-nextjs'
import { Auth } from '@supabase/ui'
import { useRouter } from 'next/router'
import { message } from 'antd'

function MyApp ({ Component, pageProps }: AppProps) {
  const router = useRouter()
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (!session && router.pathname !== '/' && event === 'SIGNED_OUT') {
      router.push('/')
      message.success('You are now signed out')
    }
  })

  return (
    <>
      <header>
        <title>Moonay</title>
        <meta name="description" content="Keep track of your moo-ney" />
        <link rel="icon" href="/favicon.ico" />
      </header>
      <Auth.UserContextProvider supabaseClient={supabaseClient}>
        <UserProvider supabaseClient={ supabaseClient }>
          <Component {...pageProps} />
        </UserProvider>
      </Auth.UserContextProvider>
    </>
  )
}

export default MyApp
