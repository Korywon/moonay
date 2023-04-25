import {
  Card,
  CardBody,
  CardHeader,
  Heading,
  LinkBox,
  LinkOverlay,
  Stat,
  StatHelpText,
  StatNumber
} from '@chakra-ui/react'
import React from 'react'

interface MoonayTabCardProps {
  balance: number
  date: string
  name: string
}

const MoonayTabCard = ({ balance, date, name }: MoonayTabCardProps): JSX.Element => {
  return (
    <LinkBox as={Card}>
      <LinkOverlay href="#">
        <CardHeader>
          <Heading size="md">{name}</Heading>
        </CardHeader>
        <CardBody>
          <Stat>
            <StatNumber>${balance}</StatNumber>
            <StatHelpText>Last change: {date}</StatHelpText>
          </Stat>
        </CardBody>
      </LinkOverlay>
    </LinkBox>
  )
}

export default MoonayTabCard
