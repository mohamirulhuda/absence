
import { useEffect, useState } from "react";
import { getStudentsByClass } from "../api";
import { Students } from "../types";

export function useStudentsByClass(classroom: string | null) {
    const [students, setStudents] = useState<Students[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!classroom) {
            setStudents([]);
            return;
        }
        setLoading(true);
        getStudentsByClass(classroom).then((data) => {
            setStudents(data);
            setLoading(false);
        });
    }, [classroom]);
    return { students, loading }
}