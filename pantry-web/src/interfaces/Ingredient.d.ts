export interface Ingredient {
    name: string,
    ingredientId: number
}

export interface PantryIngredient {
    pantryIngredientId: number;
    quantity: number;
    unit: string;
    name: string;
    date_bought: string;
    expiration_date: string;
}

export interface FilteredIngredient {
    value: string,
    label: string
}