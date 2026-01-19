import { useState } from "react";
import type { Filter } from "../types/filter";

interface Props {
  onSearch: (filters: Filter) => void;
}

export const Filters = ({ onSearch }: Props) => {
  const [localFilters, setLocalFilters] = useState<Filter>({});

  const handleChange = (key: keyof Filter, value: string) => {
    setLocalFilters((prev: any) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const handleSearch = () => {
    onSearch(localFilters);
  };

  return (
    <div className="filters">
      <input
        placeholder="Nombre"
        onChange={(e) => handleChange("name", e.target.value)}
      />

      <input
        placeholder="Especie"
        onChange={(e) => handleChange("species", e.target.value)}
      />

      <input
        placeholder="Localización"
        onChange={(e) => handleChange("location", e.target.value)}
      />

      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
};
