"use client"
import {
  IconBuildingBank,
  IconClipboardData,
  IconCreditCard,
  IconTablePlus
} from '@tabler/icons-react';
import {
  Container,
  Flex,
  SimpleGrid,
  Text,
  UnstyledButton,
  useMantineTheme,
} from '@mantine/core';
import classes from './styles/HomePage.module.css';
import Link from 'next/link';

const mockdata = [
  { title: 'Input Absensi', icon: IconTablePlus, color: 'lime', link:'/record' },
  { title: 'Rekap Absensi', icon: IconClipboardData, color: 'red', link:'/report' }
];

export default function HomePageCard() {
  const theme = useMantineTheme();

  const items = mockdata.map((item) => (
    <UnstyledButton key={item.title} className={classes.item} component={Link} href={item.link}>
      <item.icon color={theme.colors[item.color][6]} size={32} stroke={1.5} />
      <Text fw={500} size="lg" mt={7}>
        {item.title}
      </Text>
    </UnstyledButton>
  ));

  return (
    <Container h='80vh' fluid size='xl'>
        <Flex
            h='80vh'
            direction='row'
            justify='center'
            align='center'
        >
        <SimpleGrid w='100vh' cols={{ base:1, lg:2 }} mt="md" spacing='xl' autoFlow='auto-fit'>
            {items}
        </SimpleGrid>
        </Flex>
    </Container>
  );
}