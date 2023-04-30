import { type MoonayTab } from '@/types'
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
import { useSupabaseClient } from '@supabase/auth-helpers-react'
import { Field, Form, Formik } from 'formik'
import { useRouter } from 'next/router'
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
  const supabase = useSupabaseClient()
  const router = useRouter()
  const toast = useToast()

  const onSubmitNewTabForm = async (
    values: MoonayCreateNewTabFormValues
  ): Promise<void> => {
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError != null) {
      console.error(userError.name, userError.message)
      toast({
        title: 'Oh no 😭',
        description: 'Unable to get user data.',
        status: 'success',
        isClosable: true
      })
      return
    }

    const { data, error: insertError } = await supabase.from('tabs').insert({
      name: values.name
    }).select()

    const newTab = (data?.[0] as unknown) as MoonayTab

    const { error: insertTabUserError } = await supabase
      .from('tab_users').insert({
        user_id: user?.id,
        user_type: 'owner',
        tab_id: newTab.id
      })

    if (insertError != null) {
      console.error(insertError.code, insertError.message, insertError.details)
      toast({
        title: 'Oh no 😭',
        description: 'Unable to create new tab.',
        status: 'success',
        isClosable: true
      })
    } else if (insertTabUserError != null) {
      console.error(
        insertTabUserError.code,
        insertTabUserError.message,
        insertTabUserError.details
      )
      toast({
        title: 'Oh no 😭',
        description: 'Unable to create new tab.',
        status: 'success',
        isClosable: true
      })
    } else {
      toast({
        title: 'New tab created 🙌',
        description: `${values?.name as string} tab was created.`,
        status: 'success',
        isClosable: true
      })
      await router.push(`/tab/${newTab.id}`)
    }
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
