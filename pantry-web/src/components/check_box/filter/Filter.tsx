import FilterButton from "./FilterButton";
import AddSelectedToFilterButton from "./AddSelectedToFilterButton";
import ClearFilterButton from "./ClearFilterButton";

interface FilterProps{
    selected: number[];
    setFilter: (selected: number[]) => void;
    filter: number[];
}

export default function Filter({ selected, setFilter, filter }: FilterProps) {
    return (
        <>
            Filtering {filter.length} ingredients
            <br/>
            <FilterButton
                selected = {selected}
                setFilter= {setFilter}>
            </FilterButton>
            <AddSelectedToFilterButton
                setFilter = {setFilter}
                selected = {selected}
                filter = {filter}>   
            </AddSelectedToFilterButton>
            <ClearFilterButton
                setFilter = {setFilter}
                filter = {filter}>
            </ClearFilterButton>
        </>
    )
}