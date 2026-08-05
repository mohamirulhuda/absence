"use client";

import { AppShell, Card } from "@mantine/core";
import { HeaderNav } from "./header/HeaderNav";
import { SideBarLayout } from "./sidebar/SideBarLayout";
import { useDisclosure } from "@mantine/hooks";

interface AdminPages {
    children: React.ReactNode
}

export default function AdminLayout({ children }: AdminPages) {
    const [opened, { toggle }] = useDisclosure();

    return (
        <>
            <AppShell
                padding='md'
                header={{ height: 60 }}
                navbar={{
                    width: 200,
                    breakpoint: 'sm',
                    collapsed: { mobile: !opened }
                }}
            >
                <AppShell.Header>
                    <HeaderNav isOpen={opened} onToggle={toggle} withBurger/>
                </AppShell.Header>
                <AppShell.Navbar>
                    <SideBarLayout />
                </AppShell.Navbar>
                <AppShell.Main>
                    <Card h={2000}>
                        {children}
                    </Card>
                </AppShell.Main>
            </AppShell>
        </>
    );
}