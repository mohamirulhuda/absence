'use client'

import { Button, Container, Flex, Paper } from '@mantine/core'
import Link from 'next/link'

export function RecordClassButton() {
    return(
        <Container size='lg' mt={50}>
            <Paper withBorder shadow='5px 5px 0px 0px #ffcb8f98' p='xl' bg='gray.1' >
                <Flex 
                    direction={{ base: 'column', sm:'row' }}
                    gap='lg'
                    justify='flex-start'
                    align='center'
                >
                    <Button component={Link} href='/record/xii-a' size='lg' fullWidth>XII A</Button>
                    <Button component={Link} href='/record/xii-b' size='lg' fullWidth>XII B</Button>
                    <Button component={Link} href='/record/xii-c' size='lg' fullWidth>XII C</Button>
                    <Button component={Link} href='/record/xii-d' size='lg' fullWidth>XII D</Button>
                    <Button component={Link} href='/record/xii-e' size='lg' fullWidth>XII E</Button>
                </Flex>
            </Paper> 
            <Paper shadow='5px 5px 0px 0px #ffcb8f98' p='xl' bg='gray.1' my={50}>
                <Flex 
                    direction={{ base: 'column', sm:'row' }}
                    gap='lg'
                    justify='flex-start'
                    align='center'
                >
                    <Button component={Link} href='/record/xi-a' fullWidth size='lg'>XI A</Button>
                    <Button component={Link} href='/record/xi-b' fullWidth size='lg'>XI B</Button>
                    <Button component={Link} href='/record/xi-c' fullWidth size='lg'>XI C</Button>
                    <Button component={Link} href='/record/xi-d' fullWidth size='lg'>XI D</Button>
                </Flex>
            </Paper>             
            <Paper shadow='5px 5px 0px 0px #ffcb8f98' p='xl' bg='gray.1' my={50}>
                <Flex 
                    direction={{ base: 'column', sm:'row' }}
                    gap='lg'
                    justify='flex-start'
                    align='center'
                >
                    <Button component={Link} href='/record/x-a' fullWidth size='lg'>X A</Button>
                    <Button component={Link} href='/record/x-b' fullWidth size='lg'>X B</Button>
                    <Button component={Link} href='/record/x-c' fullWidth size='lg'>X C</Button>
                    <Button component={Link} href='/record/x-d' fullWidth size='lg'>X D</Button>
                </Flex>
            </Paper> 
            <Paper shadow='5px 5px 0px 0px #ffcb8f98' p='xl' bg='gray.1' my={50}>
                <Flex 
                    direction={{ base: 'column', sm:'row' }}
                    gap='lg'
                    justify='flex-start'
                    align='center'
                >
                    <Button component={Link} href='/record/xii-ipa' fullWidth size='lg'>XII IPA</Button>
                    <Button component={Link} href='/record/xii-ips' fullWidth size='lg'>XII IPS</Button>
                    <Button component={Link} href='/record/xii-agama' fullWidth size='lg'>XII AGAMA</Button>
                    <Button component={Link} href='/record/xi-ipa' fullWidth size='lg'>XI IPA</Button>
                    <Button component={Link} href='/record/xi-ips' fullWidth size='lg'>XI IPS</Button>
                </Flex>
            </Paper>        
        </Container>
    )
}