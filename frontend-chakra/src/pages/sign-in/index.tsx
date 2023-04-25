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
  InputRightElement,
  Text
} from '@chakra-ui/react'
import {
  faAsterisk,
  faDoorOpen,
  faEnvelope,
  faEye,
  faEyeSlash,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs'
import { useSupabaseClient } from '@supabase/auth-helpers-react'
import {
  Field,
  Form,
  Formik,
  type FormikHelpers,
  type FormikValues
} from 'formik'
import { type GetServerSideProps } from 'next'
import Link from 'next/link'
import React from 'react'

interface SignInPageProps {
  data: string
}

export const getServerSideProps: GetServerSideProps<SignInPageProps> =
  async (context) => {
    const supabase = createServerSupabaseClient(context)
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

const SignInPage = ({ data }: SignInPageProps): JSX.Element => {
  const signInFormSubmit = (
    values: FormikValues,
    _: FormikHelpers<FormikValues>
  ): void => {
    console.log(values)
  }

  return (
    <MoonayContainer>
      <Formik
        initialValues={{}}
        onSubmit={signInFormSubmit}
      >
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <Heading size="md">Sign in</Heading>
              <Text>Sign in to your Moonay account.</Text>
            </CardHeader>
            <CardBody>
                <Form className="flex flex-col gap-4">
                  <FormControl>
                    <InputGroup>
                      <InputLeftElement>
                        <FontAwesomeIcon icon={faEnvelope} />
                      </InputLeftElement>
                      <Input as={Field} name="email" placeholder="Email" type="email" />
                    </InputGroup>
                  </FormControl>
                  <MoonayPasswordField />
                  <Button as={Link} href="/reset-password" variant="link">
                    Reset password
                  </Button>
                </Form>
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
        </div>
      </Formik>
    </MoonayContainer>
  )
}

export default SignInPage
