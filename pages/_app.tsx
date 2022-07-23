import 'antd/dist/antd.css'
import '../styles/globals.css'
import type { AppProps } from 'next/app'

function MyApp ({ Component, pageProps }: AppProps) {
  return (
    <>
      <header>
        <title>Moonay</title>
        <meta name="description" content="Keep track of your moo-ney" />
        <link rel="icon" href="/favicon.ico" />
      </header>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
