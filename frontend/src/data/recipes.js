const recipes = [
  {
    id: 1,
    title: "Vegetable Poha",
    description: "A light and quick breakfast.",
    category: "Breakfast",
    prepTime: 10,
    cookTime: 20,
    image: "/images/poha.jpeg",
    ingredients: ["2 cups poha", "1 onion", "1/2 cup peas", "1 tsp mustard seeds", "1/2 tsp turmeric", "2 tbsp oil", "Salt to taste"],
    steps: ["Rinse the poha and drain it.", "Heat oil and add mustard seeds.", "Add onion and peas and cook until soft.", "Add turmeric, salt and poha.", "Mix gently, cover for 2 minutes and serve."],
  },
  {
    id: 2,
    title: "Paneer Butter Masala",
    description: "Paneer in a creamy tomato gravy.",
    category: "Dinner",
    prepTime: 15,
    cookTime: 40,
    image: "/images/Paneer_Butter_Masala.jpeg",
    ingredients: ["250 g paneer", "3 tomatoes", "1 onion", "2 tbsp butter", "1/4 cup cream", "1 tsp garam masala", "Salt to taste"],
    steps: ["Cook the onion and tomatoes until soft.", "Cool and blend into a smooth paste.", "Melt butter, then add the paste and spices.", "Add paneer and simmer for 5 minutes.", "Stir in the cream and serve."],
  },
  {
    id: 3,
    title: "Mango Lassi",
    description: "A chilled yogurt and mango drink.",
    category: "Beverages",
    prepTime: 5,
    cookTime: 0,
    image: "/images/mango_lassi.jpeg",
    ingredients: ["1 cup mango pulp", "1 cup yogurt", "1/2 cup milk", "1 tbsp sugar", "Ice cubes"],
    steps: ["Add everything to a blender.", "Blend until smooth.", "Pour into glasses and serve chilled."],
  },
];

export default recipes;