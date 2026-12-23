interface SearchRecipeProps {
    setRecipeQuery (query: string): void;
};

export default function SearchRecipe( {setRecipeQuery}: SearchRecipeProps) {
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