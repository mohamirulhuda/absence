
import { useState } from "react";
import { useTeachersOption } from "./useTeachersOption"
import { useStudentsByClass } from "./useStudentsByClass";

export function useAttendance() {
    const { options:  teachersOption, loading: teachersLoading } = useTeachersOption();
    const [ selectedTeacher, setSelectedTeacher ] = useState<number | null>(null);  
    const [selectedClass, setSelectedClass] = useState<string | null>(null);
    const [jamKe, setJamKe] = useState<number>(1);


    const { students, loading: studentLoading } = useStudentsByClass(selectedClass)

    const [submitting, setSubmitting] = useState(false);

    return {
        selectedTeacher, 
        setSelectedTeacher, 
        teachersOption, 
        teachersLoading,
    };
}