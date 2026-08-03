"use client"
import { useEffect, useState } from 'react';
import { DataTable } from 'mantine-datatable'; 
import { Students } from '@/features/record/types';
import axios from 'axios';
import { Flex, Text } from '@mantine/core';
import { AttendanceChip } from './RecordAttendanceChip';

export default function RecordDataTable() {

    const [records, setRecords] = useState<Students[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                const response = await axios.get('https://dummyjson.com/users');
                setRecords(response.data.users);
            } catch (error) {
                console.error('Failed to fetch data', error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    return (
            <DataTable
                fetching={loading}
                minHeight={500}
                height={300}
                withTableBorder
                columns={[
                    { accessor: 'id', title:"No", noWrap: true, pinned: 'left' },
                    { 
                        accessor: 'nama', 
                        title: "Nama",
                        pinned: 'left', 
                        render: (record) => (
                            <Text
                                size="sm"
                                style={{
                                    whiteSpace: "normal",
                                    overflowWrap: "break-word",
                                    lineHeight: 1.3,
                                }}
                            >
                                {record.firstName} {record.firstName} {record.lastName}
                            </Text>
                        )
                    },
                    { 
                        accessor: 'actions',
                        title: <Flex justify="center" mr={6}>Absensi</Flex>,
                        render: (record) => ( 
                            <AttendanceChip 
                                studentId={record.id}
                                defaultValue='h'
                            />
                        ),
                    },
                ]}
                records={records}
            />
    );
}