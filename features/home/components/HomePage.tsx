"use client"

import { HeaderNav } from "@/components/layout/header/HeaderNav"
import { Container } from "@mantine/core"
import HomePageCard from "./HomePageCard"

export default function HomePage() {
    return(
        <>
            <HeaderNav />
            <Container>
                <HomePageCard />
            </Container>
        </>
    )
}