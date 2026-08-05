"use client"
import {
    IconChalkboardTeacher,
    IconSchool,
    IconUserScreen,
    IconDatabaseImport,
    IconBellRinging,
} from '@tabler/icons-react';
import { Anchor, Box } from '@mantine/core';
import classes from './SideBar.module.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const data = [
    { link: '/admin/dashboard', label: 'Dashboard', icon: IconChalkboardTeacher },
    { link: '/admin/teachers', label: 'Teacher', icon: IconSchool },
    { link: '/admin/students', label: 'Student', icon: IconUserScreen },
    { link: '/record', label: 'Notifications', icon: IconBellRinging },
    { link: '/report', label: 'Databases', icon: IconDatabaseImport },
];

export function SideBarLayout() {
    const pathname = usePathname();
    console.log(pathname);

    const links = data.map((item) => (
        <Anchor
            component={Link}
            underline='never'
            className={classes.link}
            data-active={item.link === pathname || undefined}
            href={item.link}
            key={item.label}
        >
            <item.icon className={classes.linkIcon} stroke={1.5} />
            <span>{item.label}</span>
        </Anchor>
    ));

    return (
        <>
            <div className={classes.navbarMain}>
                <Box p={10} >
                    {links}
                </Box>
            </div>
        </>
    );
}