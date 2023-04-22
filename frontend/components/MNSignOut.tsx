import { LogoutOutlined } from '@ant-design/icons'
import { supabaseClient } from '@supabase/auth-helpers-nextjs'
import { Button, Card } from 'antd'

export default function MNSignOut () {
  return (
    <Card>
      <Button
        onClick={() => supabaseClient.auth.signOut()}
        type="primary"
        danger
      >
        <LogoutOutlined />{' '}Sign out
      </Button>
    </Card>
  )
}
