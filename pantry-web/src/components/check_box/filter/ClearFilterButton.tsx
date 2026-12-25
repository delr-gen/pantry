// clear filter array

interface ClearFilterButtonProps {
    setFilter: (newFilter: Map<number, string>) => void;
    filter: Map<number, string>;
}

export default function ClearFilterButton({ setFilter, filter }: ClearFilterButtonProps) {
    const handleClick = () => {
        setFilter(new Map<number,string>());
    }

    return (
        <button onClick={handleClick} disabled={filter.size === 0}>
            Clear Filter
        </button>
    );
}