import {
  Button,
  FormControl,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement
} from '@chakra-ui/react'
import {
  faAsterisk,
  faEye,
  faEyeSlash
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Field } from 'formik'
import React from 'react'

interface MoonayPasswordFieldProps {
  name?: string
  placeholder?: string
}

const MoonayPasswordField = ({
  name = 'password',
  placeholder = 'Password'
}: MoonayPasswordFieldProps): JSX.Element => {
  const [showPassword, setShowPassword] = React.useState(false)
  return (
    <FormControl>
      <InputGroup>
        <InputLeftElement>
          <FontAwesomeIcon icon={faAsterisk} />
        </InputLeftElement>
        <Input
          as={Field}
          name={name}
          placeholder={placeholder}
          type={showPassword ? 'text' : 'password'}
        />
        <InputRightElement>
          <Button
            onClick={() => { setShowPassword(!showPassword) }}
            variant="link"
          >
            <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
          </Button>
        </InputRightElement>
      </InputGroup>
    </FormControl>
  )
}

export default MoonayPasswordField
