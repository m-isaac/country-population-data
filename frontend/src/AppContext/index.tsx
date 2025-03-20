import {
  createContext,
  useState,
  PropsWithChildren,
  useContext,
  useMemo,
} from "react";
import { DataPoint, Population } from "../types";

type AppContext = {
  selectedPoint: DataPoint | undefined;
  selectedDataset: Population | undefined;
  setSelectedPoint: (point: DataPoint) => void;
  setSelectedDataset: (dataset: Population) => void;
  resetState: () => void;
};

const Context = createContext<AppContext | null>(null);

const AppContextProvider: React.FC<
  PropsWithChildren<{ value?: AppContext }>
> = (props) => {
  const [selectedPoint, setSelectedPoint] = useState<DataPoint>();
  const [selectedDataset, setSelectedDataset] = useState<Population>();

  const resetState = () => {
    setSelectedPoint(undefined);
    setSelectedDataset(undefined);
  };

  const value: AppContext = useMemo(
    () => ({
      selectedPoint,
      selectedDataset,
      setSelectedPoint,
      setSelectedDataset,
      resetState,
    }),
    [selectedDataset, selectedPoint]
  );

  return <Context.Provider value={value}>{props.children}</Context.Provider>;
};

const useAppContext = () => {
  const appContext = useContext(Context);
  if (!appContext) throw new Error("App context was used outside its provider");
  return appContext;
};
// eslint-disable-next-line react-refresh/only-export-components
export { AppContextProvider, useAppContext };
