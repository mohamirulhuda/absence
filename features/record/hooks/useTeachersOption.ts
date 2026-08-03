import { useEffect, useState } from "react";
import { Teachers } from "../types";
import { getTeachersOption } from "../api";


export function useTeachersOption() {
    const [options, setOptions] = useState<Teachers[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTeachersOption().then((data) => {
            setOptions(data);
            setLoading(false);
        });
    }, []);

    return { options, loading };
}