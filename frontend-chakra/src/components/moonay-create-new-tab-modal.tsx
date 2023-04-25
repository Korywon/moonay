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
import { faIdCardClip, faPlus, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Field, Form, Formik } from 'formik'
import React from 'react'

interface MoonayCreateNewTabModalProps {
  isOpen: boolean
  onClose: () => void
}

interface MoonayCreateNewTabFormValues {
  name?: string
}

const MoonayCreateNewTabModal = ({
  isOpen,
  onClose
}: MoonayCreateNewTabModalProps): JSX.Element => {
  const initialValues: MoonayCreateNewTabFormValues = {}
  const toast = useToast()

  const onSubmitNewTabForm = (values: MoonayCreateNewTabFormValues): void => {
    toast({
      title: 'New tab created 🙌',
      description: `${values?.name as string} tab was created.`,
      status: 'success',
      isClosable: true
    })
    toast({
      title: 'Implement this 🛠️',
      status: 'warning'
    })
  }

  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose}>
      <Formik initialValues={initialValues} onSubmit={onSubmitNewTabForm}>
        <Form>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Create new tab</ModalHeader>
            <ModalCloseButton />
            <ModalBody className="flex flex-col gap-4">
              <Text>Create a new tab to track your changes.</Text>
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faIdCardClip} />
                  </InputLeftElement>
                  <Input
                    as={Field}
                    isRequired
                    name="name"
                    placeholder="Tab name"
                  />
                </InputGroup>
              </FormControl>
            </ModalBody>
            <ModalFooter>
              <Button colorScheme="green" mr={4} type="submit">
                <FontAwesomeIcon icon={faPlus} />&nbsp;Create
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

export default MoonayCreateNewTabModal
