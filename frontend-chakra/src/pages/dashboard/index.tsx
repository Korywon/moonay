import MoonayContainer from '@/components/moonay-container'
import MoonayLogo from '@/components/moonay-logo'
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Grid,
  GridItem,
  Heading,
  Text
} from '@chakra-ui/react'
import { faDoorOpen, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'

const Dashboard = (): JSX.Element => {
  return (
    <MoonayContainer>
      <MoonayLogo />
      <Grid gap={4} templateColumns="repeat(2, 1fr)">
        <GridItem>
          <Card>
            <CardHeader>
              <Heading size="md">Funny league fund</Heading>
            </CardHeader>
            <CardBody>
              <Heading size="xs">Balance</Heading>
              <Text pt="2" fontSize="sm">
                $102.03
              </Text>
            </CardBody>
          </Card>
        </GridItem>
        <GridItem>
          <Card>
            <CardHeader>
              <Heading size="md">Funny league fund</Heading>
            </CardHeader>
            <CardBody>
              <Heading size="xs">Balance</Heading>
              <Text pt="2" fontSize="sm">
                $102.03
              </Text>
            </CardBody>
          </Card>
        </GridItem>
        <GridItem>
          <Card>
            <CardHeader>
              <Heading size="md">Funny league fund</Heading>
            </CardHeader>
            <CardBody>
              <Heading size="xs">Balance</Heading>
              <Text pt="2" fontSize="sm">
                $102.03
              </Text>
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
