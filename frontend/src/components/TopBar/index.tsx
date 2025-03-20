import { Country } from "../../types";
import Select from "react-select";
import { type ComponentProps } from "react";
import { useAppContext } from "../../AppContext";

const customStyles: ComponentProps<typeof Select<Country, true>>["styles"] = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "#222831",
    borderColor: state.isFocused ? "#00ADB5" : "#393E46",
    boxShadow: state.isFocused ? "0 0 8px #00ADB5" : "none",
    "&:hover": {
      borderColor: "#00ADB5",
    },
    color: "#EEEEEE",
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "#393E46",
    borderRadius: "8px",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#FF2E63"
      : state.isFocused
      ? "#222831"
      : "#393E46",
    color: state.isSelected ? "#fff" : "#EEEEEE",
    cursor: "pointer",
    "&:active": {
      backgroundColor: "#FF2E63",
    },
  }),
  singleValue: (base) => ({
    ...base,
    color: "#00ADB5",
  }),
  input: (base) => ({
    ...base,
    color: "#EEEEEE",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#757575",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "#FF2E63",
    "&:hover": { color: "#FF2E63" },
  }),
  indicatorSeparator: (base) => ({
    ...base,
    backgroundColor: "#393E46",
  }),
};

type Props = {
  data: Country[];
  isPending: boolean;
  error: Error | null;
  onSelectChange: (value: readonly Country[]) => void;
};

function TopBar({ data, isPending, error, onSelectChange }: Props) {
  const { resetState } = useAppContext();
  if (isPending) return "Loading...";

  if (error) return "An error has occurred: " + error.message;

  return (
    <Select
      isMulti={true}
      name="countries"
      options={data}
      getOptionLabel={(country) => country.name}
      getOptionValue={(country) => country.code}
      styles={customStyles}
      onChange={(value) => {
        if (value.length === 0) resetState();
        onSelectChange(value);
      }}
    />
  );
}

export { TopBar };
