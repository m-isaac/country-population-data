import { DataPoint, Population } from "../types";

const calculateGrowth = (
  selectedPoint: DataPoint | undefined,
  selectedDataset: Population | undefined
) => {
  if (!selectedPoint || !selectedDataset) return "Could not be determined";
  const indexOfSelectedPoint =
    selectedDataset.population_data.indexOf(selectedPoint);
  if (indexOfSelectedPoint < 1) return "Could not be determined";
  const previousPoint =
    selectedDataset.population_data[indexOfSelectedPoint - 1];
  if (selectedPoint.population === null || previousPoint.population === null)
    return "Could not be determined";
  return (
    (
      (100 * (selectedPoint.population - previousPoint.population)) /
      selectedPoint.population
    ).toFixed(2) + " %"
  );
};

export { calculateGrowth };
