import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { API_URL } from "../utils/api";

const deleteData = async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/food/${id}`);
};

export function useFoodDataDelete() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteData,
        retry: 2,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["food-data"] });
        },
    });
}
