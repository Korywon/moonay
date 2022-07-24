import 'antd/dist/antd.css'
import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { UserProvider } from '@supabase/auth-helpers-react'
import { supabaseClient } from '@supabase/auth-helpers-nextjs'
import { Auth } from '@supabase/ui'

function MyApp ({ Component, pageProps }: AppProps) {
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
