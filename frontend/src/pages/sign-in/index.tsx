import MoonayContainer from '@/components/moonay-container'
import MoonayPasswordField from '@/components/moonay-password-field'
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  FormControl,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
  useToast
} from '@chakra-ui/react'
import {
  faDoorOpen,
  faEnvelope,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { createPagesServerClient } from '@supabase/auth-helpers-nextjs'
import { useSupabaseClient } from '@supabase/auth-helpers-react'
import {
  Field,
  Form,
  Formik,
  type FormikHelpers
} from 'formik'
import { type GetServerSideProps, type GetServerSidePropsContext } from 'next'
import Link from 'next/link'
import router from 'next/router'
import React from 'react'

interface SignInPageProps {
  data: string
}

export const getServerSideProps: GetServerSideProps<SignInPageProps> = async (
  context: GetServerSidePropsContext
) => {
  const supabase = createPagesServerClient(context)
  const { data: { session } } = await supabase.auth.getSession()
  if (session == null) return { props: { data: 'hello world' } }
  return {
    props: { data: 'hello world' },
    redirect: {
      destination: '/dashboard',
      permanent: false
    }
  }
}

interface SignInValues {
  email: string
  password: string
}

const SignInPage = ({ data }: SignInPageProps): JSX.Element => {
  const initialValues: SignInValues = { email: '', password: '' }
  const signInFormSubmit = async (
    values: SignInValues,
    _helpers: FormikHelpers<SignInValues>
  ): Promise<void> => {
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password
    })

    if (error == null) {
      toast({
        title: 'Welcome back 🖖',
        description: 'Bringing you to the dashboard.',
        status: 'success',
        isClosable: true
      })
      await router.push('/dashboard')
    } else {
      console.error(error.name, error.message)
      toast({
        title: 'Oh no 😭',
        description: 'Unable to sign in with these credentials.',
        status: 'error',
        isClosable: true
      })
    }
  }
  const supabase = useSupabaseClient()
  const toast = useToast()

  return (
    <MoonayContainer logoHref="/">
      <Formik
        initialValues={initialValues}
        onSubmit={signInFormSubmit}
      >
        <Form className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <Heading size="md">Sign in</Heading>
              <Text>Sign in to your Moonay account.</Text>
            </CardHeader>
            <CardBody className="flex flex-col gap-4">
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faEnvelope} />
                  </InputLeftElement>
                  <Input
                    as={Field}
                    name="email"
                    placeholder="Email"
                    type="email"
                  />
                </InputGroup>
              </FormControl>
              <MoonayPasswordField />
              <Button as={Link} href="/reset-password" variant="link">
                Reset password
              </Button>
            </CardBody>
          </Card>
          <div className="flex gap-4 justify-end" >
            <Button colorScheme="green" type="submit">
              <FontAwesomeIcon icon={faDoorOpen} />
              &nbsp;
              Sign in
            </Button>
            <Button as={Link} href="/sign-up">
              <FontAwesomeIcon icon={faUserPlus} />
              &nbsp;
              Sign up
            </Button>
          </div>
        </Form>
      </Formik>
    </MoonayContainer>
  )
}

export default SignInPage
