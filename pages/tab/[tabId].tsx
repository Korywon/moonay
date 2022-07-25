import { getUser, supabaseClient, withPageAuth } from '@supabase/auth-helpers-nextjs'
import { useUser } from '@supabase/auth-helpers-react'
import { PostgrestError, User } from '@supabase/supabase-js'
import {
  Breadcrumb,
  Button,
  Card,
  Col,
  Form,
  Input,
  InputNumber,
  Layout,
  message,
  Modal,
  Row,
  Typography,
} from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import MNTableChanges, {
  MNTableChangesData,
} from '../../components/MNTableChanges'
import { supabase } from '../../utils/supabaseClient'

const { Title } = Typography
const { Content } = Layout

type TabData = {
  name: string;
  owner_id: string;
  created_at: string;
} | null;

type ChangeData = {
  name: string;
  status: string;
  amount: number;
  balance: number;
  created_at: string;
}

const getTab = async (user: any, tabId: number) => {
  const { data, error } = await supabaseClient
    .from('tabs')
    .select('name, owner_id, created_at')
    .or(`owner_id.eq.${user?.id}`)
    .eq('id', tabId)
    .single()
  return { data, error }
}

export const getServerSideProps = withPageAuth({
  redirectTo: '/',
  async getServerSideProps (context) {
    const { user } = await getUser(context)
    const { tabId } = context.query as any
    const { data: tabData } = await getTab(user, Number.parseInt(tabId))

    return {
      props: {
        tab: tabData
      }
    }
  }
})

export default function Tab (
  props: {
    tab: any,
  }
) {
  const { user } = useUser()
  const router = useRouter()
  const { tabId } = router.query

  // TODO: Get this server side.
  const [changes, setChanges] = useState<ChangeData[]>()
  // async function getChanges () {
  //   try {
  //     const { data, error, status } = await supabase
  //       .from('changes')
  //       .select('name, status, amount, user_id, created_at, updated_at')
  //       .eq('tab_id', tabId)

  //     if (error && status !== 406) {
  //       throw error
  //     }

  //     if (data) {
  //       // Calculates the balance for each change.
  //       // TODO: Reverse can be pretty expensive. Change it so it goes
  //       // backwards with the ordering happening at the server.
  //       const amounts = data.map(obj => obj.amount)
  //       const balances: number[] = []
  //       amounts.forEach((amt, i) => {
  //         if (i === 0) balances.push(amt)
  //         else balances.push(amt + balances[i - 1])
  //       })

  //       const calcData = data.map((change, index) => {
  //         return {
  //           ...change,
  //           balance: balances[index],
  //         }
  //       })

  //       setChanges(calcData.reverse())
  //     }
  //   } catch (error: any) {
  //     alert(error?.message)
  //   }
  // }
  // useEffect(
  //   () => { if (router.isReady) getChanges() },
  //   [router.isReady],
  // )

  const [form] = Form.useForm()
  const [modalVisible, setModalVisible] = useState<boolean>(false)
  const handleModalOk = async () => {
    const newData = {
      tab_id: tabId,
      user_id: user?.id,
      name: form.getFieldValue('name'),
      amount: form.getFieldValue('amount'),
      status: 'Done',
    }
    const { error, status } = await supabase
      .from('changes')
      .insert([newData])

    if (error) {
      error as PostgrestError
      console.error(newData)
      alert(`${status} ${error.message}`)
    }
    setModalVisible(false)
    router.replace(router.asPath)
  }

  return (
    <>
      <Modal
        title="Create new change"
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        visible={modalVisible}
      >
        <Form form={form} labelCol={{ span: 8 }}>
          <Form.Item label="Change name" name="name">
            <Input />
          </Form.Item>
          <Form.Item label="Change amount" name="amount">
            <InputNumber step="0.01"/>
          </Form.Item>
        </Form>
      </Modal>
      <Layout>
        <Content style={{ padding: '32px' }}>
          <Breadcrumb>
            <Breadcrumb.Item>
              <Link href="/dashboard">Dashboard</Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>Tab</Breadcrumb.Item>
            <Breadcrumb.Item>{props?.tab?.name ?? 'null'}</Breadcrumb.Item>
          </Breadcrumb>
          <br />
          <Card>
            <Title>{props?.tab?.name ?? 'null'}</Title>
            <Title level={4}>Users</Title>
            <Row>
              <Col span={12}>{props?.tab?.owner_id ?? 'null'} (owner)</Col>
            </Row>
            <br />
            <Title level={4}>Balance</Title>
            <Row>
              <Col span={12}>
                  ${changes?.reduce((accumulator, change) => {
                return accumulator + change.amount
              }, 0)}
              </Col>
              <Col span={12} style={{ textAlign: 'right' }}>
                <Button
                  type="primary"
                  onClick={() => { setModalVisible(true) }}
                >Create change</Button>
              </Col>
            </Row>
            <br />
            <MNTableChanges
              data={changes?.map((change, index) => {
                return {
                  key: index,
                  name: change.name,
                  status: change.status,
                  amount: change.amount,
                  balance: change.balance,
                  createdAt: new Date(change.created_at).toLocaleString(),
                }
              }) as MNTableChangesData[]}
            />
          </Card>
          <br />
          <Card>
            <Button
              type="primary"
              danger
              onClick={() => supabase.auth.signOut()}
            >Sign out</Button>
          </Card>
        </Content>
      </Layout>
    </>
  )
}
