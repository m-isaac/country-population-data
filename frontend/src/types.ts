type Country = {
  code: string;
  name: string;
};

type DataPoint = { year: string; population: number | null };

type Population = {
  country: Country;
  population_data: DataPoint[];
};

export type { Country, DataPoint, Population };
