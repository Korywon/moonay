import { supabaseClient } from '@supabase/auth-helpers-nextjs'
import { Auth } from '@supabase/ui'
import { Card, Typography } from 'antd'
import Image from 'next/image'

export default function MNSignIn () {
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
        <Auth supabaseClient={supabaseClient} />
      </Card>
    </div>
  )
}
