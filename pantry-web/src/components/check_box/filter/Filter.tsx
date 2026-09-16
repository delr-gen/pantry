import FilterButton from "./FilterButton";
import AddSelectedToFilterButton from "./AddSelectedToFilterButton";

interface FilterProps{
    selected: number[];
    setFilter: (selected: number[]) => void;
    filter: number[];
}

export default function Filter({ selected, setFilter, filter }: FilterProps) {
    return (
        <>
            <FilterButton
                selected = {selected}
                setFilter= {setFilter}>
            </FilterButton>
            <AddSelectedToFilterButton
                setFilter = {setFilter}
                selected = {selected}
                filter = {filter}>   
            </AddSelectedToFilterButton>
        </>
    )
}