import { DesktopOutlined, FileOutlined, PieChartOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons'
import { supabaseClient, supabaseServerClient, withPageAuth } from '@supabase/auth-helpers-nextjs'
import { Button, Card, Col, Layout, Menu, MenuProps, Row, Space, Typography } from 'antd'
import { Header } from 'antd/lib/layout/layout'
import Sider from 'antd/lib/layout/Sider'
import MenuItem from 'antd/lib/menu/MenuItem'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

type MNDashboardProps = {
  username?: string;
  status?: number;
  error?: any;
} | null

export const getServerSideProps = withPageAuth({
  redirectTo: '/',
  async getServerSideProps (context) {
    const { data } = await supabaseServerClient(context)
      .from('profiles')
      .select('username')
      .single()

    return { props: { username: data?.username || '' } }
  },
})

export default function Dashboard (props: MNDashboardProps) {
  return (
    <Layout>
      <Layout.Content style={{ padding: '32px' }}>
        <Space direction="vertical">
          <Card>
            <Typography.Title>
              <span>
                Moonay
                {' '}
                <Image src={'/cow.png'} alt="cow" width={32} height={32} />
              </span>
            </Typography.Title>
            <p>Welcome{props?.username ? ` ${props?.username}` : ''}!</p>
          </Card>
          <Card>
            <Row>
              <Col span={12}>
                <Typography.Title level={4}>Accounts</Typography.Title>
              </Col>
              <Col span={12} style={{ textAlign: 'right' }}>
                <Link href="/account/create">
                  <Button
                    style={{ maxWidth: '256px' }}
                    type="primary"
                  >Create account</Button>
                </Link>
              </Col>
            </Row>
          </Card>
          <Card>
            <Typography.Title level={4}>Settings</Typography.Title>
            <Link href="/profile">Profile</Link><br />
          </Card>
          <Card>
            <Button
              type="primary"
              htmlType="submit"
              onClick={() => supabaseClient.auth.signOut()}
              style={{ maxWidth: '256px' }}
              danger
            >Sign out</Button>
          </Card>
        </Space>
      </Layout.Content>
    </Layout>
  )
}
