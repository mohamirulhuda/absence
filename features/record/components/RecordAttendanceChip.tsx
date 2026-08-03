"use client"
import { Chip, Group } from "@mantine/core";
import { useState } from "react";

export function AttendanceChip({ studentId , defaultValue } : {studentId : number, defaultValue: string}) {
  const [value, setValue] = useState(defaultValue);

  return (
    <Chip.Group
      multiple={false}
      value={value}
      onChange={(val) => {
        setValue(val);
        console.log(studentId, val);
      }}
    >
      <Group gap={4} wrap="nowrap" justify="center">
        <Chip value="s">S</Chip>
        <Chip value="i">I</Chip>
        <Chip value="a">A</Chip>
        <Chip value="h">H</Chip>
      </Group>
    </Chip.Group>
  );
}