"use client"
import { Burger, Button, Container, Group, Menu, Modal, Text } from '@mantine/core';
import { SignOutIcon } from '@phosphor-icons/react';
import classes from './HeaderNav.module.css';
import { useDisclosure } from '@mantine/hooks';

interface HeaderProps {
    withBurger?: boolean;
    isOpen?: boolean ;
    onToggle?: () => void;
}

export function HeaderNav({ withBurger = false , isOpen, onToggle }: HeaderProps) {
    const [opened, { open, close }] = useDisclosure(false);

    return (
        <header className={classes.header}>
            <Container size="xl" className={classes.inner}>
                <Group >
                    <Burger
                        hidden={!withBurger}
                        my={10} p={10}
                        opened={isOpen}
                        onClick={onToggle}
                        hiddenFrom='sm'
                        size='sm'
                    />
                    <h2>Absensi Online </h2>
                </Group>
                <Menu shadow="md" width={200}>
                    <Menu.Target>
                        <Button variant="subtle" color='gray' visibleFrom='xs'>Mohammad Amirul Huda</Button>
                    </Menu.Target>
                    <Menu.Dropdown>
                        <Menu.Item leftSection={<SignOutIcon size={14} />} onClick={open}>Logout</Menu.Item>
                    </Menu.Dropdown>
                </Menu>
                <Button variant="subtle" color='gray' hiddenFrom='xs' onClick={open}><SignOutIcon size={20} /></Button>
            </Container>
            <Modal opened={opened} onClose={close} centered withCloseButton={false}>
                <Text>Apakah anda ingin keluar akun?</Text>
            </Modal>
        </header>
    );
}