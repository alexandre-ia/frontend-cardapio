import axios, { type AxiosPromise } from "axios";
import type { FoodData } from "../interface/FoodData";
import { useQuery } from "@tanstack/react-query";

import { API_URL } from "../utils/api";

const fetchData = async (): AxiosPromise<FoodData[]> => {
  const response = axios.get(API_URL + "/food");
  return response;
}

export function useFoodData() {
  const query = useQuery({
    queryFn: fetchData,
    queryKey: ["food-data"],
    retry: 2
  })

  return {
    ...query,
    data: query.data?.data
  }
}