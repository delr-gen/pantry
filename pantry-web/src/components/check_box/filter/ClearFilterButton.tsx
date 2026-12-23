// clear filter array

interface ClearFilterButtonProps {
    setFilter: (filter: number[]) => void;
    filter: number[];
}

export default function ClearFilterButton({ setFilter, filter }: ClearFilterButtonProps) {
    const handleClick = () => {
        setFilter([]);
    }

    return (
        <button onClick={handleClick} disabled={filter.length === 0}>
            Clear Filter
        </button>
    );
}