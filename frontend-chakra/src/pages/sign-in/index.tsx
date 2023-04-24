import MoonayContainer from '@/components/moonay-container'
import {
  Button,
  FormControl,
  Input,
  InputGroup,
  InputLeftElement,
  Text
} from '@chakra-ui/react'
import {
  faAsterisk,
  faDoorOpen,
  faEnvelope,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  Form,
  Formik,
  type FormikHelpers,
  type FormikValues
} from 'formik'
import Link from 'next/link'
import React from 'react'

const SignIn = (): JSX.Element => {
  const signInFormSubmit = (
    values: FormikValues,
    _: FormikHelpers<FormikValues>
  ): void => {
    console.log(values)
  }

  return (
    <MoonayContainer>
      <Text>Sign in to your Moonay account.</Text>
      <Formik
        initialValues={{}}
        onSubmit={signInFormSubmit}
      >
        <Form className="flex flex-col gap-4">
          <FormControl>
            <InputGroup>
              <InputLeftElement>
                <FontAwesomeIcon icon={faEnvelope} />
              </InputLeftElement>
              <Input name="email" placeholder="Email" type="email" />
            </InputGroup>
          </FormControl>
          <FormControl>
            <InputGroup>
              <InputLeftElement>
                <FontAwesomeIcon icon={faAsterisk} />
              </InputLeftElement>
              <Input name="password" placeholder="Password" type="password" />
            </InputGroup>
          </FormControl>
          <div className="flex gap-4" >
            <Button as={Link} colorScheme="green" href="/dashboard">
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
          <Link href="/reset-password">Reset password</Link>
        </Form>
      </Formik>
    </MoonayContainer>
  )
}

export default SignIn
