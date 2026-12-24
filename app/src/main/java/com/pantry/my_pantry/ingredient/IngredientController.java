package com.pantry.my_pantry.ingredient;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(value="/api")
public class IngredientController {
    @Autowired
    private JdbcTemplate jdbcTemplate;

    @GetMapping("/searchingredients")
    public List<Ingredient> getIngredientByName(@RequestParam("ingredientName") String ingredientName) {
        ingredientName = ingredientName + "%";
        String query = """
            SELECT * 
            FROM Ingredients 
            WHERE name LIKE ?
            ORDER BY name ASC
            LIMIT 5
        """;

        IngredientMapper ingredientMapper = new IngredientMapper();
        List<Ingredient> ingredients = jdbcTemplate.query(query, ingredientMapper, ingredientName);
        return ingredients;
    }
}
