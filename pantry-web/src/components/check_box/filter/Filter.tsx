import AddSelectedToFilterButton from "./AddSelectedToFilterButton";
import ClearFilterButton from "./ClearFilterButton";
import SelectedFilters from "./SelectedFilters";

interface FilterProps{
    selected: number[];
    setFilter: (newFilter: Map<number, string>) => void;
    filter: Map<number, string>;
    setSelected: (selected: number[]) => void;
}

export default function Filter({ selected, setFilter, filter, setSelected }: FilterProps) {
    return (
        <>
            <SelectedFilters
                filter = {filter}
                setFilter = {setFilter}>
            </SelectedFilters>
            <AddSelectedToFilterButton
                setFilter = {setFilter}
                selected = {selected}
                setSelected= {setSelected}
                filter = {filter}>   
            </AddSelectedToFilterButton>
            <ClearFilterButton
                setFilter = {setFilter}
                filter = {filter}>
            </ClearFilterButton>
        </>
    )
}