import { Button } from "react-bootstrap";

// get all ingredients that are expired and delete them from the database
// refresh pantry list to reflect that the pantry has changed

interface deleteExpiredIngredientsButtonProps {
    setIngredientListIsUpdated: (isUpdated: boolean) => void;
}

async function deleteExpiredIngredients() {
    try{
        const url = new URL(`${import.meta.env.VITE_API_URL}/api/deleteexpiredingredients`);
        const response = await fetch(url, {
            method: "DELETE"
        });
        
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        else {
            return response.json();
        }
    }
    catch (error:unknown) {
        if (error instanceof Error){
            console.error(error.message);
        }
    }
}

export default function DeleteExpiredIngredientsButton({setIngredientListIsUpdated}: deleteExpiredIngredientsButtonProps) {
    function handleClick() {
        deleteExpiredIngredients().then((response) => {
            if (response) {
                alert("Success");
                setIngredientListIsUpdated(false);
            }
            else {
                alert("No expired ingredients to delete");
            }
        })
    }

    return (
        <Button onClick={handleClick}>Delete Expired Ingredients</Button>
    )
}