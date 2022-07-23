import { Session, User } from '@supabase/supabase-js'
import { Breadcrumb, Layout, Typography } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import MNTable from '../../components/MNTable'
import { supabase } from '../../utils/supabaseClient'

const { Title } = Typography
const { Content } = Layout

type AccountData = {
  name: string;
  owner_id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
} | null;

export default function Account () {
  const session: Session | null = supabase.auth.session()
  const router = useRouter()
  const { accountId } = router.query

  const [loading, setLoading] = useState<boolean>(false)
  const [accountData, setAccountData] = useState<AccountData>(null)

  async function getAccount () {
    try {
      setLoading(true)
      const user: User | null = supabase.auth.user()

      const { data, error, status } = await supabase
        .from('accounts')
        .select('name, owner_id, user_id, created_at, updated_at')
        .or(`owner_id.eq.${user?.id},user_id.eq.${user?.id}`)
        .eq('id', accountId)
        .single()

      if (error && status !== 406) {
        throw error
      }

      if (data) {
        setAccountData(data)
      }
    } catch (error: any) {
      alert(error?.message)
    } finally {
      setLoading(true)
    }
  }

  useEffect(() => { getAccount() }, [session])

  return (
    <Layout>
      <Content style={{ padding: '32px' }}>
        <Breadcrumb>
          <Breadcrumb.Item>
            <Link href="/">Home</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Account #{accountId}</Breadcrumb.Item>
        </Breadcrumb>
        <Title>{accountData?.name ?? 'null'}</Title>
        <Title level={4}>Users</Title>
        <ul>
          <li>{accountData?.owner_id ?? 'null'} (owner)</li>
          <li>{accountData?.user_id ?? ' null'}</li>
        </ul>
        <Title level={4}>$420.69</Title>
        <p>Here are your most recent changes</p>
        <MNTable />
      </Content>
    </Layout>
  )
}
