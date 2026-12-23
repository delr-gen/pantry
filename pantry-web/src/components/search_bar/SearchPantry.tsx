interface SearchPantryProps {
    setPantryQuery (query: string): void;
}

export default function SearchPantry( {setPantryQuery}: SearchPantryProps) {
    return (
        <form>
            <input 
                name="pantryquery"
                type="text"
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => setPantryQuery(event.target.value)}
                placeholder="Search Your Pantry"
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                    }
                }} 
            >
        </input>
        </form>
    )
}