import {
  Button,
  FormControl,
  Input,
  InputGroup,
  InputLeftElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useToast
} from '@chakra-ui/react'
import { faEnvelope, faFloppyDisk, faIdBadge, faUser, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Field, Form, Formik } from 'formik'
import React, { useEffect, useState } from 'react'
import MoonayPasswordField from './moonay-password-field'
import { type GetServerSideProps } from 'next'
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs'
import { useSupabaseClient } from '@supabase/auth-helpers-react'

interface MoonayProfileFormValues {
  id?: string
  email?: string
  username?: string
  password?: string
  confirm?: string
}

interface MoonayProfileModalProps {
  formValues?: MoonayProfileFormValues
  isOpen: boolean
  onClose: () => void
}

const MoonayProfileModal = ({
  formValues = {},
  isOpen,
  onClose
}: MoonayProfileModalProps): JSX.Element => {
  const [initialValues, setInitialValues] =
    useState<MoonayProfileFormValues>(formValues)
  const supabase = useSupabaseClient()
  const toast = useToast()
  const onSubmitProfileForm = (values: MoonayProfileFormValues): void => {
    toast({
      title: 'Profile changes saved ✏️',
      description: 'Changes made to your profile were saved.',
      status: 'success',
      isClosable: true
    })
    toast({
      title: 'Implement this 🛠️',
      status: 'warning'
    })
  }

  useEffect(() => {
    async function getUser (): Promise<void> {
      const { data: { user } } = await supabase.auth.getUser()
      setInitialValues({ email: user?.email, id: user?.id })
    }
    getUser().then(() => { ; }).catch(() => { ; })
  }, [supabase.auth])

  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose}>
      <Formik initialValues={initialValues} onSubmit={onSubmitProfileForm}>
        <Form>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Profile</ModalHeader>
            <ModalCloseButton />
            <ModalBody className="flex flex-col gap-4">
              <Text>Make changes to your profile.</Text>
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faIdBadge} />
                  </InputLeftElement>
                  <Input as={Field} name="id" placeholder="ID" />
                </InputGroup>
              </FormControl>
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faEnvelope} />
                  </InputLeftElement>
                  <Input as={Field} name="email" placeholder="Email" type="email" />
                </InputGroup>
              </FormControl>
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faUser} />
                  </InputLeftElement>
                  <Input as={Field} name="username" placeholder="Username" />
                </InputGroup>
              </FormControl>
              <MoonayPasswordField />
              <MoonayPasswordField
                name="confirm"
                placeholder="Confirm password"
              />
            </ModalBody>
            <ModalFooter >
              <Button colorScheme="green" mr={4} type="submit">
                <FontAwesomeIcon icon={faFloppyDisk} />&nbsp;Save
              </Button>
              <Button onClick={onClose}>
                <FontAwesomeIcon icon={faXmark} />&nbsp;Close
              </Button>
            </ModalFooter>
          </ModalContent>
        </Form>
      </Formik>
    </Modal>
  )
}

export default MoonayProfileModal
