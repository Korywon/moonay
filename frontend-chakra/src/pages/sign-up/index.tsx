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

const SignUpPage = (): JSX.Element => {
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
              <Heading size="md">Sign up</Heading>
              <Text>Sign up for a Moonay account.</Text>
            </CardHeader>
            <CardBody>
              <Form className="flex flex-col gap-4">
                <FormControl>
                  <InputGroup>
                    <InputLeftElement>
                      <FontAwesomeIcon icon={faEnvelope} />
                    </InputLeftElement>
                    <Input name="email" placeholder="Email" type="email" />
                  </InputGroup>
                </FormControl>
                <MoonayPasswordField name="password" placeholder="Password" />
                <MoonayPasswordField name="confirm" placeholder="Confirm password" />
              </Form>
            </CardBody>
          </Card>
          <div className="flex gap-4 justify-end" >
            <Button as={Link} colorScheme="green" href="/dashboard">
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
        </div>
      </Formik>
    </MoonayContainer>
  )
}

export default SignUpPage
