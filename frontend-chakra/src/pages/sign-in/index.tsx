import MoonayLogo from '@/components/moonay-logo'
import {
  Button,
  FormControl,
  Input,
  InputGroup,
  InputLeftElement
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
    <div className="flex h-screen">
      <div className="m-auto flex flex-col">
        <MoonayLogo />
        <br />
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
              <Button>
                <FontAwesomeIcon icon={faUserPlus} />
                &nbsp;
                Sign up
              </Button>
            </div>
            <Link href="/reset-password">Reset password</Link>
          </Form>
        </Formik>
      </div>
    </div>
  )
}

export default SignIn
