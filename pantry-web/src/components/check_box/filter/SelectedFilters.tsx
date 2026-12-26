import Button from 'react-bootstrap/Button';

interface SelectedFiltersProps{
    filter: Map<number, string>;
    setFilter: (newMap: Map<number, string>) => void
}

export default function SelectedFilters( { filter, setFilter }: SelectedFiltersProps) {
    function handleClick(id: number) {
        const newMap = new Map(filter);
        newMap.delete(id);
        setFilter(newMap);
    }

    return (
        <div>
            {
                [...filter.keys()].map((id: number) => ( 
                    <Button key={id} onClick={() => handleClick(id)}>
                        {filter.get(id)}
                    </Button>
                ))
            }
        </div>
    )
}