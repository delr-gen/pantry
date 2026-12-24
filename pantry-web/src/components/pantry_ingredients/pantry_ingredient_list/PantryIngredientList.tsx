import "./PantryIngredientList.css"
import { useState } from "react";
import IngredientCheckBox from "../../check_box/IngredientCheckBox";
import SearchPantry from "../../search/SearchPantry";
import DeselectAllButton from "../../check_box/DeselectAllButton";
import type { PantryIngredient } from "../../../interfaces/PantryIngredient";


interface pantryIngredientListProps {
    ingredientListIsUpdated: boolean
    setIngredientListIsUpdated: (isUpdated: boolean) => void
    selected: number[]
    setSelected: (newSelected: number[]) => void
}


export default function pantryIngredientList( {ingredientListIsUpdated, setIngredientListIsUpdated, selected, setSelected}: pantryIngredientListProps) {
    const [pantryIngredients, setPantryIngredients] = useState<PantryIngredient[]>([]);
    const today = new Date().toISOString().split('T')[0];

    return (
    <div>
        <SearchPantry
            ingredientListIsUpdated={ingredientListIsUpdated}
            setIngredientListIsUpdated={setIngredientListIsUpdated}
            setPantryIngredients={setPantryIngredients}
        ></SearchPantry>
        <DeselectAllButton
            setSelected={setSelected}
            selected={selected}
        ></DeselectAllButton>
        <ol>
            {pantryIngredients.map((ingredient: PantryIngredient) => 
                (
                    <li key={ingredient.pantryIngredientId}>
                        <div className="ingredient-item">
                            {ingredient.quantity} {ingredient.unit} {ingredient.name}
                            <IngredientCheckBox
                                pantryIngredientId={ingredient.pantryIngredientId}
                                selected={selected}
                                setSelected={setSelected}
                            ></IngredientCheckBox>
                        </div>
                        <div className="ingredient-dates">
                            Bought on {ingredient.date_bought}
                            <br></br>
                            {ingredient.expiration_date >= today && <div>Expires {ingredient.expiration_date}</div>}
                            {ingredient.expiration_date < today && <div className="expired">Expired on {ingredient.expiration_date}</div>}
                        </div>
                    </li>
                )
            )}
        </ol>
    </div>
    )
}
