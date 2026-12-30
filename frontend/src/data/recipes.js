export const categories = ["Breakfast", "Lunch", "Dinner", "Snacks", "Desserts", "Beverages"];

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
  {
    id: 4,
    title: "Vegetable Pulao",
    description: "Fragrant rice with mixed vegetables.",
    category: "Lunch",
    prepTime: 15,
    cookTime: 25,
    image: "/images/pulao.jpeg",
    ingredients: ["1 cup basmati rice", "1 cup mixed vegetables", "1 onion", "Whole spices", "2 tbsp oil", "Salt to taste"],
    steps: ["Soak the rice for 15 minutes.", "Fry the spices and onion.", "Add the vegetables and rice.", "Add 2 cups water and salt.", "Cover and cook until soft."],
  },
  {
    id: 5,
    title: "Samosa",
    description: "Crispy pastry with spiced potato.",
    category: "Snacks",
    prepTime: 30,
    cookTime: 20,
    image: "/images/samosa.jpeg",
    ingredients: ["2 cups flour", "3 boiled potatoes", "1/2 cup peas", "1 tsp cumin", "Spices and salt", "Oil for frying"],
    steps: ["Knead a firm dough.", "Cook the potato filling with spices.", "Shape cones and fill them.", "Seal the edges.", "Fry on low heat until golden."],
  },
  {
    id: 6,
    title: "Gulab Jamun",
    description: "Soft milk dumplings in sugar syrup.",
    category: "Desserts",
    prepTime: 20,
    cookTime: 25,
    image: "/images/gulab_jamun.jpeg",
    ingredients: ["1 cup milk powder", "1/4 cup flour", "3 tbsp milk", "1 cup sugar", "1 cup water", "Cardamom", "Oil for frying"],
    steps: ["Boil sugar, water and cardamom into a syrup.", "Make a soft dough.", "Roll small smooth balls.", "Fry on low heat until brown.", "Soak in warm syrup for an hour."],
  },
];

const saved = JSON.parse(localStorage.getItem("myRecipes") || "[]");

export default [...recipes, ...saved];