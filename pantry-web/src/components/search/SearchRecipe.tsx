import { useEffect, useState } from "react";
import type { Recipe } from "../../interfaces/Recipe";

async function getPantryRecipes(offset: number, limit: number, query: string, selected: number[]) {
    let response = null;
    try {
        const params = {
            offset: offset.toString(),
            limit: limit.toString(),
            name: query,
            filtered_ingredients: selected.toString()
        };
        const paramString = new URLSearchParams(params).toString();

        response = await fetch(`${import.meta.env.VITE_API_URL}/api/pantryrecipes?${paramString}`, {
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

async function getRecipeLength(query: string, selected: number[]) {
    try {
        const url = new URL(`${import.meta.env.VITE_API_URL}/api/recipelength`);
        const params = {"name": query, "ingredients": selected.toString()};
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

interface SearchRecipeProps {
    offset: number,
    limit: number,
    filter: Map<number, string>,
    ingredientListIsUpdated: boolean,
    setOffset(offset: number): void,
    setPage(page: number): void,
    setRecipeLength(recipeLength: number): void,
    setListRecipes(recipes: Recipe[]): void
};

// returns a list of recipes based on the query, filter, and page
export default function SearchRecipe( {offset, limit, filter, ingredientListIsUpdated, setOffset, setPage, setRecipeLength, setListRecipes}: SearchRecipeProps) {
    const [recipeQuery, setRecipeQuery] = useState("");
    
    // resets offset and page to 0 and 1 respectively if they are not already
    // retrieves recipes when a query or filter is applied
    useEffect(() => {
        const timeOutId = setTimeout(() => {
            if (offset != 0) {
                setOffset(0);
                setPage(1);
            }
            else {
                handlePantryRecipeChange();
            }
        }
        , 500);
        return () => clearTimeout(timeOutId);
    }, [recipeQuery, filter])


    // change recipe list view when offset or pantry ingredients change
    useEffect(() => {
            handlePantryRecipeChange();
    }, [offset, ingredientListIsUpdated])

    // gets length of recipes retrieved to determine if right offset button should be disabled
    useEffect(() => {
        getRecipeLength(recipeQuery, Array.from(filter.keys())).then(response => setRecipeLength(response));
    })

    // retrieves recipes from backend based on the parameters and updates recipe list view
    function handlePantryRecipeChange() {
        const filterIds = Array.from(filter.keys());
        getPantryRecipes(offset, limit, recipeQuery, filterIds).then(
            (data: Recipe[]) => {
                setListRecipes(data)
            }
        )
        getRecipeLength(recipeQuery, filterIds).then(
            (data) => {
                setRecipeLength(data);
            }
        )
    }

    return (
        <form>
            <input
                name="recipequery"
                type="text"
                onChange={(event: React.ChangeEvent  <HTMLInputElement>) => setRecipeQuery(event.target.value)}
                placeholder="Search Recipe Names"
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