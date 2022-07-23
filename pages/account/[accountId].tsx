import { Session, User } from '@supabase/supabase-js'
import { Breadcrumb, Button, Card, Col, Form, Input, Layout, Modal, Row, Typography } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import MNTable from '../../components/MNTable'
import useCheckSession from '../../hooks/useCheckSession'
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

type ChangeData = {
  name: string;
  status: string;
  amount: number;
  balance: number;
}

export default function Account () {
  const [session, setSession] = useState<Session | null>(supabase.auth.session())
  const router = useRouter()
  const { accountId } = router.query

  const [checkSession] = useCheckSession(session, setSession, router);
  useEffect(() => { checkSession() }, [checkSession])

  // TODO: Get this server side.
  const [accountData, setAccountData] = useState<AccountData>(null)
  async function getAccount () {
    try {
      const user: User | null = supabase.auth.user()

      // TODO: Join profiles table to get name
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
    }
  }
  useEffect(
    () => { if (router.isReady) getAccount() },
    [session, router.isReady],
  )

  // TODO: Get this server side.
  const [changes, setChanges] = useState<ChangeData[]>()
  async function getChanges () {
    try {
      const { data, error, status } = await supabase
        .from('changes')
        .select('name, status, amount, user_id, created_at, updated_at')
        .eq('id', accountId)

      if (error && status !== 406) {
        throw error
      }

      if (data) {
        setChanges(data)
      }
    } catch (error: any) {
      alert(error?.message)
    }
  }
  useEffect(
    () => { if (router.isReady) getChanges() },
    [session, router.isReady],
  )

  const [modalVisible, setModalVisible] = useState<boolean>(false)
  const handleModalOk = () => {
    setModalVisible(false)
  }

  console.log(changes)

  return (
    <>
      <Modal
        title="Create new change"
        onOk={() => setModalVisible(false)}
        onCancel={() => setModalVisible(false)}
        visible={modalVisible}
      >
        <Form>
          <Form.Item label="Change name">
            <Input />
          </Form.Item>
          <Form.Item label="Change amount">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
      <Layout>
        <Content style={{ padding: '32px' }}>
          <Breadcrumb>
            <Breadcrumb.Item>
              <Link href="/dashboard">Dashboard</Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>Account #{accountId}</Breadcrumb.Item>
          </Breadcrumb>
          <br />
          <Card>
            <Title>{accountData?.name ?? 'null'}</Title>
            <Title level={4}>Users</Title>
            <Row>
              <Col span={12}>{accountData?.owner_id ?? 'null'} (owner)</Col>
              <Col span={12}>{accountData?.user_id ?? 'null'} (user)</Col>
            </Row>
            <Row>
              <Col span={12}>
                <Title level={4}>$420.69</Title>
              </Col>
              <Col span={12} style={{ textAlign: 'right' }}>
                <Button
                  type="primary"
                  onClick={() => { setModalVisible(true) }}
                >Create change</Button>
              </Col>
            </Row>
            <MNTable />
          </Card>
        </Content>
      </Layout>
    </>
  )
}
