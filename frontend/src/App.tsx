import styled from "styled-components";
import { TopBar } from "./components/TopBar";
import useTopBar from "./components/TopBar/useTopBar";
import { useQueries } from "@tanstack/react-query";
import { API_BASE_URL } from "./constants";
import { Population } from "./types";
import Charts from "./components/Charts";
import { useMemo } from "react";
import { useAppContext } from "./AppContext";
import { calculateGrowth } from "./utils";
import background from "./background.svg";

const AppWrapper = styled.div`
  width: 100dvw;
  height: 100dvh;
  padding: 0.5rem 1rem;
  background-image: ${"url(" + background + ")"};
  background-repeat: no-repeat;
  background-size: cover;
  background-attachment: fixed;
`;

const CenteredContainer = styled.div`
  width: 100%;
  height: 73%;
  display: grid;
  padding: 1rem;
  place-items: center;
  gap: 2.5rem;
`;

const Details = styled.div`
  border: 2px solid gray;
  border-radius: 20px;
  color: #000000;
  font-size: x-large;
  padding: 0.8rem;
  background-color: #ffffff69;
  text-align: center;
`;

function App() {
  const { selectedCountries, ...topBarProps } = useTopBar();
  const { selectedPoint, selectedDataset } = useAppContext();

  calculateGrowth(selectedPoint, selectedDataset);

  const populationQueries = useQueries({
    queries: selectedCountries.map(({ code }) => {
      return {
        queryKey: ["countryCode", code],
        staleTime: Infinity,
        queryFn: () =>
          fetch(`${API_BASE_URL}/population/${code}`).then(
            (r) => r.json() as Promise<Population>
          ),
      };
    }),
  });

  const isLoading = useMemo(
    () => populationQueries.some(({ isLoading }) => isLoading),
    [populationQueries]
  );

  const chartData = useMemo(
    () => populationQueries.map(({ data }) => data!),
    [populationQueries]
  );

  return (
    <AppWrapper>
      <TopBar {...topBarProps} />
      <CenteredContainer>
        {!isLoading && <Charts data={chartData} />}
        {selectedPoint && (
          <Details>
            {selectedDataset!.country.name}
            <br />
            Growth: {calculateGrowth(selectedPoint, selectedDataset)}
          </Details>
        )}
      </CenteredContainer>
    </AppWrapper>
  );
}

export default App;
