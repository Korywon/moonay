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
import React from 'react'
import MoonayPasswordField from './moonay-password-field'

interface MoonayProfileModalProps {
  isOpen: boolean
  onClose: () => void
}

interface MoonayProfileFormValues {
  email?: string
  username?: string
  password?: string
  confirm?: string
}

const MoonayProfileModal = ({
  isOpen,
  onClose
}: MoonayProfileModalProps): JSX.Element => {
  const initialValues: MoonayProfileFormValues = {}
  const toast = useToast()
  const onSubmitProfileForm = (values: MoonayProfileFormValues): void => {
    console.log(values)
    toast({
      description: 'Changes made to your profile were saved.',
      status: 'success',
      isClosable: true,
      title: 'Profile changes saved'
    })
  }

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
