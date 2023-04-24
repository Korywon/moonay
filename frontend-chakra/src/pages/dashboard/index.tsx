import MoonayContainer from '@/components/moonay-container'
import MoonayCreateNewTabModal from '@/components/moonay-create-new-tab-modal'
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Grid,
  GridItem,
  Heading,
  Stat,
  StatHelpText,
  StatLabel,
  StatNumber,
  useDisclosure
} from '@chakra-ui/react'
import { faDoorOpen, faPlus, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'

const Dashboard = (): JSX.Element => {
  const { isOpen, onClose, onOpen } = useDisclosure()

  return (
    <MoonayContainer>
      <MoonayCreateNewTabModal isOpen={isOpen} onClose={onClose} />
      <div className="grid">
        <Button onClick={onOpen}>
          <FontAwesomeIcon icon={faPlus} />&nbsp;Create new tab
        </Button>
      </div>
      <Grid gap={4} templateColumns="repeat(2, 1fr)">
        <GridItem>
          <Card>
            <CardHeader>
              <Heading size="md">Funny league fund</Heading>
            </CardHeader>
            <CardBody>
              <Stat>
                <StatLabel>Balance</StatLabel>
                <StatNumber>$420.69</StatNumber>
                <StatHelpText>2069-04-20</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>
        <GridItem>
          <Card>
            <CardHeader>
              <Heading size="md">Funny league fund</Heading>
            </CardHeader>
            <CardBody>
              <Stat>
                <StatLabel>Balance</StatLabel>
                <StatNumber>$420.69</StatNumber>
                <StatHelpText>2069-04-20</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>
        <GridItem>
          <Card>
            <CardHeader>
              <Heading size="md">Funny league fund</Heading>
            </CardHeader>
            <CardBody>
              <Stat>
                <StatLabel>Balance</StatLabel>
                <StatNumber>$420.69</StatNumber>
                <StatHelpText>2069-04-20</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>
      </Grid>
      <div className="grid grid-cols-2 gap-4">
        <Button as={Link} colorScheme="red" href="/sign-in">
          <FontAwesomeIcon icon={faDoorOpen} />&nbsp;Sign out
        </Button>
        <Button as={Link} href="/profile">
          <FontAwesomeIcon icon={faUser} />&nbsp;Profile
        </Button>
      </div>
    </MoonayContainer>
  )
}

export default Dashboard
