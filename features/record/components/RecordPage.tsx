"use client"
import { useParams } from 'next/navigation';
import { HeaderNav } from '@/components/layout/header/HeaderNav';
import { RecordForm } from '@/features/record/components/RecordForm';
import { Button, Card, Container, Grid, GridCol, Text } from '@mantine/core';
import RecordDataTable from './RecordDataTable';

export default function RecordPage() {
    const { classId } = useParams();

    return (
        <>
           <HeaderNav />
           <Container size={"xl"} mt={{ lg:50 }}>
                <Grid gap={{ base:20, lg:50 }}>
                    <GridCol span={{ base:12 , lg:4 }}>
                        <Grid>
                            <GridCol span={12}>
                                <RecordForm />
                            </GridCol>
                            <GridCol span={12}>
                                <Button visibleFrom='lg' fullWidth>Simpan Data</Button>
                            </GridCol>
                        </Grid>
                    </GridCol>
                    <GridCol span={{ base:12 , lg:8 }}>
                        <Card shadow="sm" withBorder>
                            <Card.Section mb={10} py={5} px={15} withBorder>
                                <Text fw={500}>Data Siswa Kelas <Text fw={500} tt='uppercase' span> { classId } </Text></Text>
                            </Card.Section>
                            <RecordDataTable />
                        </Card>
                    </GridCol>
                    <Button size="lg" hiddenFrom='lg' mb={20} fullWidth>Simpan Data</Button>
                </Grid>
           </Container>
        </>
    );
}
