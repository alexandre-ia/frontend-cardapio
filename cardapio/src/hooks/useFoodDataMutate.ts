import axios from "axios";
import type { FoodData } from "../interface/FoodData";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { API_URL } from "../utils/api";

const postData = async (data: FoodData): Promise<FoodData> => {
  const token = localStorage.getItem('token');
  
  if (data.id) {
    const response = await axios.put<FoodData>(`${API_URL}/food/${data.id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } else {
    const response = await axios.post<FoodData>(`${API_URL}/food`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  }
};

export function useFoodDataMutate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postData,
    retry: 2,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["food-data"] });
    },
  });
}
