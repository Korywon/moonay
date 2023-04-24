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
  ModalOverlay
} from '@chakra-ui/react'
import { faIdCardClip, faPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Form, Formik } from 'formik'
import React from 'react'

interface MoonayCreateNewTabModalProps {
  isOpen: boolean
  onClose: () => void
}

const MoonayCreateNewTabModal = ({
  isOpen,
  onClose
}: MoonayCreateNewTabModalProps): JSX.Element => {
  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Create new tab</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Formik initialValues={{}} onSubmit={() => { ; }}>
            <Form>
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faIdCardClip} />
                  </InputLeftElement>
                  <Input name="name" placeholder="Tab name" />
                </InputGroup>
              </FormControl>
            </Form>
          </Formik>
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="green">
            <FontAwesomeIcon icon={faPlus} />&nbsp;Create
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default MoonayCreateNewTabModal
