import type { Ingredient } from "../../interfaces/Ingredient";
import AsyncSelect from "react-select/async";
import type { SingleValue } from "react-select";

async function getIngredients(query: string) {
    try {
        const url = new URL(`${import.meta.env.VITE_API_URL}/api/searchingredients`);
        const params = {"ingredientName": query};
        url.search = new URLSearchParams(params).toString();
        const response = await fetch(url, {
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

interface IngredientOption {
    value: string,
    label: string
}

interface SearchIngredientProps{
    handleChange: (value: SingleValue<any>) => void
}

export default function SearchIngredient( {handleChange}: SearchIngredientProps) {
    const loadOptions = (
        inputValue: string,
        callback: (options: IngredientOption[]) => void
        ) => {
        setTimeout(() => {
            getIngredients(inputValue).then((response) => {
                callback(response.map((ingredient: Ingredient) => ({
                    value: ingredient.ingredientId, label:ingredient.name})
            ));
           })}
           , 1000);
        };

    return (
        <form>
            <AsyncSelect 
                name="pantryquery"
                isClearable
                loadOptions={loadOptions}
                onChange={handleChange}
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                    }
                }} >
            </AsyncSelect>
        </form>
    )
}