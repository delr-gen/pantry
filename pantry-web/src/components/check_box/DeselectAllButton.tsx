interface DeselectAllButtonProps {
    setSelected: (newSelected: number[]) => void,
    selected: number[]
}

export default function DeselectAllButton({ setSelected, selected }: DeselectAllButtonProps) {
    function handleClick() {
        setSelected([]);
    }

    return (
        <button onClick={handleClick} disabled={selected.length === 0}>
        Deselect All
        </button>
    )
}