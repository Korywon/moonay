import MoonayContainer from '@/components/moonay-container'
import { Button, Card, CardBody, CardHeader, FormControl, Heading, Input, InputGroup, InputLeftElement, Text, useToast } from '@chakra-ui/react'
import { faDoorOpen, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Field, Form, Formik } from 'formik'
import Link from 'next/link'
import React from 'react'

const ResetPasswordPage = (): JSX.Element => {
  const toast = useToast()
  const onSubmitResetPasswordForm = (): void => {
    toast({
      description: 'Check your email foo@bar.com for instructions.',
      isClosable: true,
      status: 'success',
      title: 'Email sent'
    })
  }

  return (
    <MoonayContainer>
      <Formik
        initialValues={{}}
        onSubmit={onSubmitResetPasswordForm}
      >
        <Form className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <Heading size="md">Reset password</Heading>
                <Text>Get sent instructions on resetting your password.</Text>
              </CardHeader>
              <CardBody>
                  <FormControl>
                    <InputGroup>
                      <InputLeftElement>
                        <FontAwesomeIcon icon={faEnvelope} />
                      </InputLeftElement>
                      <Input as={Field} name="email" placeholder="Email" type="email" />
                    </InputGroup>
                  </FormControl>
              </CardBody>
            </Card>
            <div className="flex gap-4 justify-end" >
              <Button colorScheme="green" type="submit">
                <FontAwesomeIcon icon={faEnvelope} />
                &nbsp;
                Send
              </Button>
              <Button as={Link} href="/sign-in">
                <FontAwesomeIcon icon={faDoorOpen} />
                &nbsp;
                Sign in
              </Button>
            </div>
          </div>
        </Form>
      </Formik>
    </MoonayContainer>
  )
}

export default ResetPasswordPage
