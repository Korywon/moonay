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
import Link from 'next/link'
import React from 'react'

interface MoonayTabCardProps {
  balance: number
  date: string
  href: string
  name: string
}

const MoonayTabCard = ({
  balance,
  date,
  href,
  name
}: MoonayTabCardProps): JSX.Element => {
  const negativeBalance = balance <= 0
  return (
    <LinkBox as={Card}>
      <LinkOverlay as={Link} href={href}>
        <CardHeader>
          <Heading size="md">{name}</Heading>
        </CardHeader>
        <CardBody>
          <Stat>
            <StatNumber color={ negativeBalance ? 'red' : 'green'}>
              {negativeBalance && '-'}${Math.abs(balance)}
            </StatNumber>
            <StatHelpText>
              Created: {new Date(date).toLocaleDateString()}
            </StatHelpText>
          </Stat>
        </CardBody>
      </LinkOverlay>
    </LinkBox>
  )
}

export default MoonayTabCard
