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
  faBackward,
  faEnvelope,
  faFloppyDisk,
  faIdBadge,
  faUser
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Form, Formik } from 'formik'
import Link from 'next/link'
import React from 'react'

const ProfilePage = (): JSX.Element => {
  const toast = useToast()
  const onSubmitProfileForm = (): void => {
    toast({
      description: 'Changes made to your profile were saved.',
      status: 'success',
      isClosable: true,
      title: 'Changes saved'
    })
  }

  return (
    <MoonayContainer>
      <Formik
        initialValues={{}}
        onSubmit={onSubmitProfileForm}
      >
        <Form className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <Heading size="md">Profile</Heading>
                <Text>Make changes to your profile.</Text>
              </CardHeader>
              <CardBody className="flex flex-col gap-4">
                <FormControl>
                  <InputGroup>
                    <InputLeftElement>
                      <FontAwesomeIcon icon={faIdBadge} />
                    </InputLeftElement>
                    <Input name="id" placeholder="ID" />
                  </InputGroup>
                </FormControl>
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
                      <FontAwesomeIcon icon={faUser} />
                    </InputLeftElement>
                    <Input name="username" placeholder="Username" />
                  </InputGroup>
                </FormControl>
                <MoonayPasswordField />
                <MoonayPasswordField
                  name="confirm"
                  placeholder="Confirm password"
                />
              </CardBody>
            </Card>
            <div className="flex gap-4 justify-end">
              <Button colorScheme="green" type="submit">
                <FontAwesomeIcon icon={faFloppyDisk} />&nbsp;Save
              </Button>
              <Button as={Link} href="/dashboard">
                <FontAwesomeIcon icon={faBackward} />&nbsp;Back
              </Button>
            </div>
        </Form>
      </Formik>
    </MoonayContainer>
  )
}

export default ProfilePage
