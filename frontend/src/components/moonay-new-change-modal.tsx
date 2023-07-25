import {
  Button,
  FormControl,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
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
import {
  faDollarSign,
  faFloppyDisk,
  faIdBadge,
  faMinus,
  faPlus,
  faXmark
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useSupabaseClient } from '@supabase/auth-helpers-react'
import { Field, Form, Formik, useFormikContext } from 'formik'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'

interface MoonayNewChangeModalProps {
  isOpen: boolean
  onClose: () => void
  tabId: string
}

interface MoonayNewChangeModalFormValues {
  amount: number
  name: string
}

const MoonayNewChangeModal = ({
  isOpen,
  onClose,
  tabId
}: MoonayNewChangeModalProps): JSX.Element => {
  const initialValues: MoonayNewChangeModalFormValues = { amount: 0, name: '' }
  const [isPositive, setIsPositive] = useState<boolean>(true)
  const [amountColor, setAmountColor] = useState<string>('')
  const supabase = useSupabaseClient()
  const router = useRouter()
  const toast = useToast()

  const onSubmitNewChangeForm = async (
    values: MoonayNewChangeModalFormValues
  ): Promise<void> => {
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('tab_changes').insert([{
      amount: values.amount,
      tab_id: tabId,
      user_id: user?.id,
      name: values.name
    }])

    if (error == null) {
      toast({
        title: 'New change added 🙌',
        description: `${values.name} was added to your tab.`,
        status: 'success',
        isClosable: true
      })
      onClose()
      await router.replace(router.asPath)
    } else {
      toast({
        title: 'Oh no 😭',
        description: 'Unable to add change.',
        status: 'success',
        isClosable: true
      })
    }
  }

  const ChangeAmountSign = (): null => {
    const { values, setFieldValue } = useFormikContext()
    useEffect(() => {
      const formValues = values as MoonayNewChangeModalFormValues
      const absAmount = Math.abs(formValues.amount)
      if (isPositive) void setFieldValue('amount', absAmount)
      else void setFieldValue('amount', absAmount * -1)
    }, [setFieldValue, values])
    return null
  }

  const ChangeAmountColor = (): null => {
    const { values, setFieldValue } = useFormikContext()
    useEffect(() => {
      const formValues = values as MoonayNewChangeModalFormValues
      if (formValues.amount > 0) setAmountColor('green')
      else if (formValues.amount < 0) setAmountColor('red')
      else setAmountColor('')
    }, [setFieldValue, values])
    return null
  }

  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose}>
      <Formik
        initialValues={initialValues}
        onSubmit={onSubmitNewChangeForm}
      >
        <Form>
          <ChangeAmountSign />
          <ChangeAmountColor />
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>New change</ModalHeader>
            <ModalCloseButton />
            <ModalBody className="flex flex-col gap-4">
              <Text>Add a new change to your tab.</Text>
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faIdBadge} />
                  </InputLeftElement>
                  <Input
                    as={Field}
                    isRequired
                    name="name"
                    placeholder="Name"
                  />
                </InputGroup>
              </FormControl>
              <FormControl>
                <InputGroup>
                  <InputLeftElement>
                    <FontAwesomeIcon icon={faDollarSign} />
                  </InputLeftElement>
                  <Input
                    as={Field}
                    color={amountColor}
                    isRequired
                    name="amount"
                    placeholder="Amount"
                    step="0.01"
                    type="number"
                  />
                  <InputRightElement>
                    <Button onClick={() => { setIsPositive(!isPositive) }}>
                      <FontAwesomeIcon icon={isPositive ? faPlus : faMinus} />
                    </Button>
                  </InputRightElement>
                </InputGroup>
              </FormControl>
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

export default MoonayNewChangeModal
