import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  getUser,
  supabaseClient,
  supabaseServerClient,
  withPageAuth,
} from '@supabase/auth-helpers-nextjs'
import { useUser } from '@supabase/auth-helpers-react'
import { Breadcrumb, Button, Card, Form, Input, Layout, message } from 'antd'
import {
  LockOutlined,
  LogoutOutlined,
  MailOutlined,
  NumberOutlined,
  SaveOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { useRouter } from 'next/router'

type ProfileProps = {
  noProfile: boolean;
  username: string;
  user: any;
}

export const getServerSideProps = withPageAuth({
  redirectTo: '/',
  async getServerSideProps (context) {
    const { user } = await getUser(context)
    const { data } = await supabaseServerClient(context)
      .from('profiles')
      .select('username')
      .single()

    return {
      props: {
        noProfile: !data?.username,
        user,
        username: data?.username || '',
      },
    }
  },
})

export default function Profile (props: ProfileProps) {
  const { user, accessToken } = useUser()
  const router = useRouter()
  const [form] = Form.useForm()
  const [updating, setUpdating] = useState<boolean>(false)
  const [changesMade, setChangesMade] = useState<boolean>(false)

  useEffect(() => {
    console.log(router.isReady)
    if (router.isReady && props?.noProfile)
      message.info('Please set a username')
  }, [props, router.isReady])

  const updateUsername = async (newUsername: string) => {
    try {
      const updates = {
        id: user?.id,
        username: newUsername,
      }

      const { error } = await supabaseClient.from('profiles').upsert(updates)

      if (error) {
        throw error
      }
      message.success('Username updated!')
    } catch (error: any) {
      message.error(error?.message)
    }
  }

  const updatePassword = async (newPassword: string) => {
    try {
      const { error } = await supabaseClient.auth.api.updateUser(
        accessToken as string,
        { password: newPassword },
      )

      if (error) {
        throw error
      }
      form.resetFields(['password'])
      message.success('Password updated!')
    } catch (error: any) {
      message.error(error?.message)
    }
  }

  const updateProfile = async () => {
    setUpdating(true)

    const username: string = form.getFieldValue('username')?.trim()
    const password: string = form.getFieldValue('password')?.trim()

    console.log(username, password)

    if (username?.length > 0) { await updateUsername(username) }
    if (password?.length > 0) { await updatePassword(password) }

    setChangesMade(false)

    setUpdating(false)
  }

  return (
    <Layout>
      <Layout.Content style={{ padding: '32px' }}>
        <Breadcrumb>
          <Breadcrumb.Item>
            <Link href="/dashboard">Dashboard</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Profile</Breadcrumb.Item>
        </Breadcrumb>
        <br />
        <Card style={{ maxWidth: '512px' }}>
          <Form
            disabled={updating}
            form={form}
            initialValues={{
              id: props?.user?.id,
              email: props?.user?.email,
              username: props?.username,
            }}
            labelCol={{ span: 4 }}
            onValuesChange={() => setChangesMade(true)}
          >
            <Form.Item label="ID" name="id">
              <Input disabled prefix={<NumberOutlined />}/>
            </Form.Item>
            <Form.Item label="Email" name="email">
              <Input disabled prefix={<MailOutlined />}/>
            </Form.Item>
            <Form.Item label="Username" name="username">
              <Input prefix={<UserOutlined />}/>
            </Form.Item>
            <Form.Item label="Password" name="password">
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>
            <Form.Item style={{ textAlign: 'right' }}>
              <Button
                type="primary"
                danger
                onClick={() => supabaseClient.auth.signOut()}
              >
                <LogoutOutlined />Sign out
              </Button>
              {' '}
              <Button
                disabled={!changesMade}
                type="primary"
                onClick={() => updateProfile()}
              >
                <SaveOutlined />{ updating ? 'Updating...' : 'Update' }
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Layout.Content>
    </Layout>
  )
}
