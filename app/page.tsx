"use client"
import { HeaderNav } from '@/components/layout/header/HeaderNav';
import { RecordForm } from '@/features/record/components/RecordForm';
import { Container, Grid, GridCol } from '@mantine/core';

export default function HomePage() {
    return (
        <>
           <HeaderNav />
           <Container size={"xl"}>
            <Grid>
                <GridCol span={4}><RecordForm /></GridCol>
            </Grid>
           </Container>
        </>
    );
}
