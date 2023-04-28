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
  faUser,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useSupabaseClient } from '@supabase/auth-helpers-react'
import {
  Field,
  Form,
  Formik,
  type FormikHelpers
} from 'formik'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React from 'react'

interface SignUpValues {
  email: string
  password: string
  username: string
}

const SignUpPage = (): JSX.Element => {
  const initialValues: SignUpValues = { email: '', password: '', username: '' }
  const router = useRouter()
  const supabase = useSupabaseClient()
  const signInFormSubmit = async (
    values: SignUpValues,
    _helpers: FormikHelpers<SignUpValues>
  ): Promise<void> => {
    const { data: { session }, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password
    })

    if (error == null) {
      await supabase.from('profiles').insert([{
        id: session?.user?.id,
        username: values.username
      }])
      toast({
        title: 'Welcome 🖖',
        description: 'Bringing you to the dashboard.',
        status: 'success',
        isClosable: true
      })
      await router.push('/dashboard')
    } else {
      console.error(error.name, error.message)
      toast({
        title: 'Oh no 😭',
        description: 'Unable to create a new account.',
        status: 'error',
        isClosable: true
      })
    }
  }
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
              <Heading size="md">Sign up</Heading>
              <Text>Sign up for a Moonay account.</Text>
            </CardHeader>
            <CardBody className="flex flex-col gap-4">
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faEnvelope} />
                  </InputLeftElement>
                  <Input
                    as={Field}
                    isRequired
                    name="email"
                    placeholder="Email"
                    type="email"
                  />
                </InputGroup>
              </FormControl>
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faUser} />
                  </InputLeftElement>
                  <Input
                    as={Field}
                    isRequired
                    name="username"
                    placeholder="Username"
                  />
                </InputGroup>
              </FormControl>
              <MoonayPasswordField name="password" placeholder="Password" />
              <MoonayPasswordField
                name="confirm"
                placeholder="Confirm password"
              />
            </CardBody>
          </Card>
          <div className="flex gap-4 justify-end" >
            <Button colorScheme="green" type="submit">
              <FontAwesomeIcon icon={faUserPlus} />
              &nbsp;
              Sign up
            </Button>
            <Button as={Link} href="/sign-in">
              <FontAwesomeIcon icon={faDoorOpen} />
              &nbsp;
              Sign in
            </Button>
          </div>
        </Form>
      </Formik>
    </MoonayContainer>
  )
}

export default SignUpPage
