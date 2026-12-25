import { Button } from "react-bootstrap";

interface AddSelectedToFilterButtonProps {
    setFilter: (filter: number[]) => void;
    filter: number[];
    selected: number[];
    setSelected: (selected: number[]) => void;
}

async function getIngredientIds(ingredients: number[]) {
    try {
        const params = new URLSearchParams();
        ingredients.forEach(ingredient => params.append('pantryIngredientIds', ingredient.toString()))

        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/ingredientids?${params.toString()}`, {
            method: "GET"
        });
        
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        else {
            return response.json();
        }
    }
    catch (error: unknown) {
        if (error instanceof Error){
            console.error(error.message);
        }
    }  
}

export default function AddSelectedToFilterButton( {setFilter, filter, selected, setSelected}: AddSelectedToFilterButtonProps) {
    function handleClick() {
        getIngredientIds(selected).then((response) => {
            setFilter([...new Set([...response, ...filter])]);
            setSelected([]);
        })
    }

    return (
        <Button
            onClick={handleClick} disabled={selected.length === 0}>Filter Selected
        </Button>
    )
}