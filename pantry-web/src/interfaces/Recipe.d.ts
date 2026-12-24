export interface Recipe {
    id: number;
    name: string;
    missingIngredients: string[];
    filteredIngredients: string[];
}