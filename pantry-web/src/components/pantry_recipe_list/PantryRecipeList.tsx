import "./PantryRecipeList.css";
import { useState } from "react";
import LeftOffsetButton from "./LeftOffsetButton";
import RightOffsetButton from "./RightOffsetButton";
import RecipeModal from "../view_recipe/RecipeModal";
import Filter from "../check_box/filter/Filter";
import SearchRecipe from "../search/SearchRecipe";
import type { Recipe } from "../../interfaces/Recipe";
import SearchIngredient from "../search/SearchIngredient";
import type { SingleValue } from "react-select";
import type { FilteredIngredient } from "../../interfaces/Ingredient";


interface PantryRecipeListProps {
    ingredientListIsUpdated: boolean;
    selected: number[];
    setSelected: (selected: number[]) => void;
    setIngredientListIsUpdated: (isUpdated: boolean) => void;
}

export default function PantryRecipeList( {ingredientListIsUpdated, selected, setSelected}: PantryRecipeListProps) {
    const [listRecipes, setListRecipes] = useState<Recipe[]>([]);
    const [id, setId] = useState<number | null>(null);
    const [show, setShow] = useState(false);
    const [offset, setOffset] = useState(0);
    const [limit, setLimit] = useState(10);
    const [page, setPage] = useState(1);
    const [recipeLength, setRecipeLength] = useState(0);
    const [filter, setFilter] = useState(new Map<number, string>);

    function handleClick(e: React.MouseEvent<HTMLAnchorElement>, id: number) {
        e.preventDefault(); 
        setShow(true);
        setId(id);
    }

    return (
        <div>
            <legend>Recipes</legend>
            <SearchRecipe 
                offset={offset}
                limit={limit}
                filter={filter}
                ingredientListIsUpdated={ingredientListIsUpdated}
                setOffset={setOffset}
                setPage={setPage}
                setRecipeLength={setRecipeLength}
                setListRecipes={setListRecipes}
            >
            </SearchRecipe>
            <SearchIngredient
                handleChange={(selectedIngredient: SingleValue<FilteredIngredient>) => {
                    if (selectedIngredient) {
                        const newMap = new Map(filter);
                        newMap.set(Number(selectedIngredient.value), selectedIngredient.label);
                        setFilter(newMap);
                    }
                }
            }>
            </SearchIngredient>
            <Filter
                selected = {selected}
                setFilter= {setFilter}
                filter = {filter}
                setSelected= {setSelected}>
            </Filter>
            <br></br>
            <LeftOffsetButton
                currOffset = {offset}
                setOffset = {setOffset}
                currPage = {page}
                setPage = {setPage}
                limit = {limit}
            ></LeftOffsetButton>
            <RightOffsetButton
                currOffset = {offset}
                setOffset = {setOffset}
                currPage = {page}
                setPage = {setPage}
                limit = {limit}
                maxLen = {recipeLength}
            ></RightOffsetButton>
            <ol className = "pantry-recipe-list">
                {listRecipes.map((recipe: Recipe) => 
                    <li key={recipe.id}>
                        <a href="#" onClick={(e) => {handleClick(e, recipe.id)}}>
                            {recipe.name}
                        </a>
                        {
                            recipe.missingIngredients.length > 0 && 
                            <div className="missing-ingredient">
                                Missing {recipe.missingIngredients.length} Ingredients: {recipe.missingIngredients.join(", ")}
                            </div>
                        }
                        {
                            filter.size == 0 && recipe.filteredIngredients.length > 0 && 
                            <div>In Your Pantry: {recipe.filteredIngredients.join(", ")}</div>
                        }
                        {
                            filter.size > 0 &&
                            <div>Includes: {recipe.filteredIngredients.join(", ")}</div>
                        }
                    </li>
                )}
            </ol>
            {show && <RecipeModal
                id={id}
                show={show}
                setShow={setShow}>
            </RecipeModal>}
        </div>
    )
}
