import { useEffect, useRef, useState } from "react";
import type { PantryIngredient } from "../../interfaces/PantryIngredient";

async function getPantryIngredients(query: string) {
    try {
        const url = new URL(`${import.meta.env.VITE_API_URL}/api/searchpantry`);
        const params = {"name": query};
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

interface SearchPantryProps {
    ingredientListIsUpdated: boolean,
    setIngredientListIsUpdated(ingredientListIsUpdated: boolean): void,
    setPantryIngredients(pantryIngredients: PantryIngredient[]): void
}

export default function SearchPantry( {ingredientListIsUpdated, setIngredientListIsUpdated, setPantryIngredients}: SearchPantryProps) {
    const [pantryQuery, setPantryQuery] = useState("");
    const didMount = useRef(false);

    useEffect(() => {
        if (!ingredientListIsUpdated) {
            if (pantryQuery === "") {
                getPantryIngredients(pantryQuery).then((response) => {
                    setPantryIngredients(response)
                    setIngredientListIsUpdated(true);
                })  
            }
            else {
                setPantryQuery("");
            }
            setIngredientListIsUpdated(true);
        }
    }, [ingredientListIsUpdated])

    useEffect(() => {
            if (didMount.current) {
                const timeOutId = setTimeout(() => {
                    getPantryIngredients(pantryQuery).then((response) => {
                            setPantryIngredients(response)
                        })    
                    }, 
                500);
                return () => clearTimeout(timeOutId);
    
            }
            else {
                didMount.current = true;
            }
        }
    , [pantryQuery]);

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
                }}>
            </input>
        </form>
    )
}