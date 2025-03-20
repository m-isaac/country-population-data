import { API_BASE_URL } from "../../constants";

import { useQuery } from "@tanstack/react-query";
import { Country } from "../../types";
import { useState } from "react";

const useTopBar = () => {
  const { isPending, error, data = [] } = useQuery<Country[]>({
    queryKey: ["countryData"],
    staleTime: Infinity,
    queryFn: () => fetch(`${API_BASE_URL}/countries`).then((res) => res.json()),
  });

  const [selectedCountries, setSelectedCountries] = useState<
    readonly Country[]
  >([]);

  return {
    data,
    isPending,
    error,
    selectedCountries,
    onSelectChange: setSelectedCountries,
  };
};

export default useTopBar;
