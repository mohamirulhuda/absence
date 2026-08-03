"use client"
import { useEffect } from 'react';
import { Text, Card, Grid, Select } from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { useAttendance } from '../hooks/useAttendance';
import 'dayjs/locale/id';

import { useState } from 'react';

export function RecordForm() {
    const {
        teachersOption, teachersLoading, selectedTeacher, setSelectedTeacher
    } = useAttendance();
    const [value, setValue] = useState<Date | null>(new Date());

    console.log(teachersOption)

    return (
        <Card shadow="sm" padding="lg" withBorder>
            <Card.Section mb={10} py={5} px={15} withBorder>
                <Text fw={500}>Form Absensi</Text>
            </Card.Section>
            <Grid rowGap={5} columnGap={25}>
                <Grid.Col span={12}>
                    <Select
                        withCheckIcon={false}
                        py={15}
                        label="Nama Guru"
                        placeholder="Nama Guru"
                        data={
                            teachersOption.map((d) => ({
                                value: String(d.id),
                                label: d.firstName + ' ' + d.lastName
                            })
                        )}
                        value={selectedTeacher ? String(selectedTeacher) : null}
                        onChange={(val) => setSelectedTeacher(val ? Number(val) : null)}
                        searchable
                    />
                </Grid.Col>
                <Grid.Col span={6}>
                    <DateInput
                        locale='id'
                        py={15}
                        value={value}
                        valueFormat="DD/MM/YYYY"
                        onChange={(date) => {
                            setValue(date as Date | null);
                        }}
                        label="Tanggal"
                        placeholder="Tanggal"
                    />
                </Grid.Col>
                <Grid.Col span={6}>
                    <Select
                        withCheckIcon={false}
                        py={15}
                        label="Jam Ke-"
                        placeholder="Jam Ke"
                        data={[
                            { value: '1', label: '1 - 2' },
                            { value: '2', label: '3 - 4' },
                            { value: '3', label: '5 - 6' },
                            { value: '4', label: '7 - 8' }
                        ]}
                    />
                </Grid.Col>
            </Grid>
        </Card>
    );
}