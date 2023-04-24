import MoonayContainer from '@/components/moonay-container'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Button,
  Card,
  CardBody,
  FormControl,
  Input,
  InputGroup,
  InputLeftElement
} from '@chakra-ui/react'
import {
  faAsterisk,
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

  return (
    <MoonayContainer>
      <Breadcrumb>
        <BreadcrumbItem>
          <BreadcrumbLink as={Link} href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink as={Link} href="/profile">Profile</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>
      <Card>
        <CardBody>
          <Formik
            initialValues={{}}
            onSubmit={() => { alert('Implement me please') }}
          >
            <Form className="flex flex-col gap-4">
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
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faAsterisk} />
                  </InputLeftElement>
                  <Input name="email" placeholder="Email" type="email" />
                </InputGroup>
              </FormControl>
              <Button colorScheme="green">
                <FontAwesomeIcon icon={faFloppyDisk} />&nbsp;Save
              </Button>
            </Form>
          </Formik>
        </CardBody>
      </Card>
    </MoonayContainer>
  )
}

export default ProfilePage
