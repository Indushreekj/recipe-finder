// ===== RECIPE DATABASE =====
const recipes = [
  // Existing Veg (Breakfast/Lunch/Dinner)
  {
    id: 1, name: "Masala Dosa", category: "Breakfast", type: "Veg", emoji: "🥞", image: "images/masala_dosa.png", time: "45 min", servings: 2,
    ingredients: ["rice", "urad dal", "potato", "onion", "green chilli", "mustard seeds", "curry leaves", "turmeric", "oil"],
    steps: ["Soak rice and urad dal overnight, grind into a smooth batter and ferment.", "Boil and mash potatoes. Heat oil, splutter mustard seeds and curry leaves.", "Add onion, green chillies and turmeric. Cook for 3 mins. Add mashed potato.", "Spread batter on a tawa, drizzle oil, place potato filling in centre, and fold."]
  },
  {
    id: 2, name: "Idli Sambar", category: "Breakfast", type: "Veg", emoji: "🫓", image: "images/idli_sambar.png", time: "30 min", servings: 4,
    ingredients: ["idli rice", "urad dal", "toor dal", "tamarind", "tomato", "mixed vegetables", "sambar powder", "mustard seeds", "curry leaves"],
    steps: ["Grind soaked rice and urad dal into batter and ferment. Steam in idli molds.", "Boil toor dal. Add tamarind water, tomatoes, vegetables and sambar powder.", "Temper with mustard seeds and curry leaves. Simmer for 10 mins.", "Serve hot idlis with sambar."]
  },
  {
    id: 3, name: "Bisi Bele Bath", category: "Lunch", type: "Veg", emoji: "🍲", image: "https://tse1.mm.bing.net/th?q=Bisi%20Bele%20Bath%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "60 min", servings: 3,
    ingredients: ["rice", "toor dal", "mixed vegetables", "bisi bele bath powder", "tamarind paste", "ghee", "curry leaves", "mustard seeds"],
    steps: ["Pressure cook rice and dal together until very soft.", "Cook mixed vegetables separately and combine with rice-dal mixture.", "Add tamarind paste, bisi bele bath powder and salt. Simmer 15 mins.", "Temper ghee with mustard seeds and curry leaves, pour over and serve."]
  },
  {
    id: 4, name: "Rasam", category: "Lunch", type: "Veg", emoji: "🍵", image: "https://tse1.mm.bing.net/th?q=Rasam%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 4,
    ingredients: ["tamarind", "tomato", "black pepper", "cumin", "garlic", "curry leaves", "mustard seeds", "coriander leaves"],
    steps: ["Extract tamarind juice. Crush tomatoes and coarsely grind pepper, cumin and garlic.", "Boil tamarind water with tomatoes and salt for 5 mins.", "Add ground spices and simmer.", "Temper mustard seeds and curry leaves in ghee. Add to rasam and garnish with coriander."]
  },
  {
    id: 5, name: "Medu Vada", category: "Breakfast", type: "Veg", emoji: "🍩", image: "https://tse1.mm.bing.net/th?q=Medu%20Vada%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "30 min", servings: 4,
    ingredients: ["urad dal", "green chilli", "black pepper", "ginger", "curry leaves", "oil"],
    steps: ["Soak urad dal for 4 hours, then grind into thick, fluffy batter.", "Mix in green chillies, pepper, ginger, and curry leaves.", "Shape batter into rings with a hole in the centre.", "Deep fry on medium heat until golden and crisp."]
  },
  {
    id: 6, name: "Pesarattu", category: "Breakfast", type: "Veg", emoji: "🫘", image: "https://tse1.mm.bing.net/th?q=Pesarattu%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "25 min", servings: 2,
    ingredients: ["green moong dal", "green chilli", "ginger", "onion", "oil", "salt"],
    steps: ["Soak moong dal 4-6 hours. Grind with green chillies, ginger and salt into batter.", "Heat tawa and spread batter. Scatter chopped onion on top.", "Drizzle oil, cook until crisp on one side. Fold and serve."]
  },
  {
    id: 7, name: "Avial", category: "Lunch", type: "Veg", emoji: "🥥", image: "https://tse1.mm.bing.net/th?q=Avial%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "35 min", servings: 4,
    ingredients: ["mixed vegetables", "coconut", "green chilli", "cumin", "yoghurt", "curry leaves", "coconut oil", "turmeric"],
    steps: ["Cut vegetables long. Cook with turmeric, salt and water until tender.", "Grind coconut, green chillies and cumin into a paste.", "Add coconut paste to vegetables. Cook gently for 5 mins.", "Remove from heat, stir in yoghurt. Finish with coconut oil and curry leaves."]
  },
  {
    id: 8, name: "Payasam", category: "Dessert", type: "Veg", emoji: "🍮", image: "https://tse1.mm.bing.net/th?q=Payasam%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "40 min", servings: 4,
    ingredients: ["vermicelli", "milk", "sugar", "ghee", "cashews", "raisins", "cardamom"],
    steps: ["Heat ghee, fry cashews and raisins. Set aside.", "Roast vermicelli in ghee. Pour milk and boil until vermicelli is cooked.", "Add sugar and cardamom, cook 5 mins.", "Top with fried cashews and raisins."]
  },
  {
    id: 9, name: "Lemon Rice", category: "Lunch", type: "Veg", emoji: "🍚", image: "https://tse1.mm.bing.net/th?q=Lemon%20Rice%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "15 min", servings: 2,
    ingredients: ["rice", "lemon", "peanuts", "mustard seeds", "urad dal", "chana dal", "turmeric", "green chilli", "curry leaves", "oil"],
    steps: ["Cook rice and let it cool. Squeeze lemon juice and mix.", "Heat oil, roast peanuts, mustard seeds, urad dal, and chana dal.", "Add green chillies, curry leaves, and turmeric.", "Pour over the rice, add salt, and mix well."]
  },
  {
    id: 10, name: "Coconut Chutney", category: "Breakfast", type: "Veg", emoji: "🥥", image: "https://tse1.mm.bing.net/th?q=Coconut%20Chutney%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "10 min", servings: 4,
    ingredients: ["coconut", "green chilli", "ginger", "roasted chana dal", "mustard seeds", "urad dal", "curry leaves", "oil", "salt"],
    steps: ["Grind coconut, green chilli, ginger, roasted chana dal, and salt with a little water to a smooth paste.", "Heat oil, temper mustard seeds, urad dal, and curry leaves.", "Pour tempering over the chutney and mix well."]
  },

  // New Veg Additions
  {
    id: 11, name: "Ragi Roti", category: "Breakfast", type: "Veg", emoji: "🫓", image: "https://tse1.mm.bing.net/th?q=Ragi%20Roti%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "25 min", servings: 2,
    ingredients: ["ragi flour", "onion", "green chilli", "coriander leaves", "cumin", "salt", "water", "oil"],
    steps: ["Mix ragi flour with chopped onions, chillies, coriander, cumin, and salt.", "Add warm water to make a soft dough.", "Pat the dough into a flat circle on a greased pan or banana leaf.", "Cook on a hot tawa with a little oil until both sides are cooked."]
  },
  {
    id: 12, name: "Chilli Idli Fry", category: "Breakfast", type: "Veg", emoji: "🌶️", image: "https://tse1.mm.bing.net/th?q=Chilli%20Idli%20Fry%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 2,
    ingredients: ["idli", "onion", "capsicum", "soy sauce", "chilli sauce", "tomato ketchup", "garlic", "oil"],
    steps: ["Cut leftover idlis into cubes and deep fry or pan fry until crisp.", "Heat oil, sauté garlic, onion, and capsicum.", "Add soy sauce, chilli sauce, and ketchup. Toss well.", "Add the fried idli cubes, toss until coated, and serve hot."]
  },
  {
    id: 13, name: "Mysore Masala Dosa", category: "Breakfast", type: "Veg", emoji: "🌯", image: "https://tse1.mm.bing.net/th?q=Mysore%20Masala%20Dosa%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "50 min", servings: 2,
    ingredients: ["dosa batter", "potato", "onion", "red chilli", "garlic", "chana dal", "butter", "mustard seeds"],
    steps: ["Prepare potato masala like regular masala dosa.", "Make a red chutney by blending red chillies, garlic, and roasted chana dal.", "Spread dosa batter on a tawa. Spread butter and the red chutney all over.", "Place potato filling in the center, fold, and serve crispy."]
  },
  {
    id: 14, name: "Uttapam", category: "Breakfast", type: "Veg", emoji: "🥞", image: "images/uttapam.png", time: "20 min", servings: 3,
    ingredients: ["dosa batter", "onion", "tomato", "green chilli", "coriander leaves", "oil"],
    steps: ["Finely chop onion, tomato, green chilli, and coriander.", "Pour a thick ladle of dosa batter on a hot tawa. Do not spread much.", "Sprinkle the chopped veggies generously on top. Drizzle oil.", "Cook until bottom is crisp, carefully flip and cook the other side."]
  },
  {
    id: 15, name: "Paddu (Appe)", category: "Breakfast", type: "Veg", emoji: "🧆", image: "https://tse1.mm.bing.net/th?q=Paddu%20(Appe)%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "25 min", servings: 3,
    ingredients: ["dosa batter", "onion", "green chilli", "coriander leaves", "mustard seeds", "oil"],
    steps: ["Mix chopped onions, chillies, and coriander into leftover dosa batter.", "Heat a paddu/appe pan and add a few drops of oil in each mold.", "Pour batter into the molds and cover. Cook on low heat.", "Flip them using a skewer and cook until golden crisp."]
  },
  {
    id: 16, name: "High Protein Dosa", category: "Breakfast", type: "Veg", emoji: "💪", image: "https://tse1.mm.bing.net/th?q=High%20Protein%20Dosa%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "40 min", servings: 3,
    ingredients: ["moong dal", "chana dal", "urad dal", "toor dal", "green chilli", "ginger", "salt", "oil"],
    steps: ["Soak all the dals together for 4 hours.", "Grind into a smooth batter with green chilli, ginger, and salt.", "Spread on a hot tawa like a thin crepe.", "Drizzle oil, cook until crisp, fold and serve."]
  },
  {
    id: 17, name: "Neer Dosa", category: "Breakfast", type: "Veg", emoji: "🫓", image: "https://tse1.mm.bing.net/th?q=Neer%20Dosa%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "30 min", servings: 4,
    ingredients: ["rice", "coconut", "salt", "water", "oil"],
    steps: ["Soak rice for 4 hours. Grind into a very fine paste with grated coconut.", "Add water to make a very thin, watery batter. Add salt.", "Pour batter on a hot greased tawa (do not spread with a ladle).", "Cover and cook on one side only until done. Fold into a triangle."]
  },
  {
    id: 18, name: "Orange Rasam", category: "Lunch", type: "Veg", emoji: "🍵", image: "https://tse1.mm.bing.net/th?q=Orange%20Rasam%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 4,
    ingredients: ["orange juice", "tomato", "rasam powder", "toor dal", "mustard seeds", "curry leaves", "ghee"],
    steps: ["Boil mashed tomatoes and cooked toor dal water with rasam powder and salt.", "Temper mustard seeds and curry leaves in ghee and add to the rasam.", "Turn off the heat. Let it cool slightly.", "Stir in fresh orange juice and serve warm."]
  },
  {
    id: 19, name: "Ragi Idiyappam", category: "Breakfast", type: "Veg", emoji: "🍝", image: "https://tse1.mm.bing.net/th?q=Ragi%20Idiyappam%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "30 min", servings: 3,
    ingredients: ["ragi flour", "rice flour", "salt", "water", "coconut"],
    steps: ["Roast ragi and rice flour slightly. Boil water with salt and a little oil.", "Mix boiling water into the flour to form a soft, non-sticky dough.", "Press the dough through an idiyappam maker onto greased steamer plates.", "Top with grated coconut and steam for 10-12 minutes."]
  },
  {
    id: 20, name: "Tomato Rasam", category: "Lunch", type: "Veg", emoji: "🍵", image: "https://tse1.mm.bing.net/th?q=Tomato%20Rasam%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 4,
    ingredients: ["tomato", "tamarind", "black pepper", "cumin", "garlic", "coriander leaves", "mustard seeds", "ghee"],
    steps: ["Crush tomatoes by hand and mix with tamarind extract.", "Coarsely crush pepper, cumin, and garlic.", "Boil the tomato-tamarind water with salt and turmeric.", "Add crushed spices, simmer, and temper with mustard seeds in ghee."]
  },
  {
    id: 21, name: "Coconut Rice", category: "Lunch", type: "Veg", emoji: "🍚", image: "https://tse1.mm.bing.net/th?q=Coconut%20Rice%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 2,
    ingredients: ["rice", "coconut", "cashews", "mustard seeds", "urad dal", "green chilli", "curry leaves", "oil"],
    steps: ["Cook rice and cool it down.", "Heat oil, temper mustard seeds, urad dal, cashews, chillies, and curry leaves.", "Add freshly grated coconut and roast lightly on low heat.", "Mix in the cooked rice and salt gently."]
  },
  {
    id: 22, name: "White Rice", category: "Lunch", type: "Veg", emoji: "🍚", image: "https://tse1.mm.bing.net/th?q=White%20Rice%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "25 min", servings: 4,
    ingredients: ["rice", "water"],
    steps: ["Wash rice thoroughly until water runs clear.", "Add water in a 1:2 ratio (rice:water).", "Cook in a pressure cooker for 3 whistles or in a pot until water is absorbed.", "Fluff with a fork and serve hot."]
  },
  {
    id: 23, name: "Andhra Style Palak Pappu", category: "Lunch", type: "Veg", emoji: "🍲", image: "https://tse1.mm.bing.net/th?q=Andhra%20Style%20Palak%20Pappu%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "35 min", servings: 4,
    ingredients: ["toor dal", "spinach", "tomato", "green chilli", "tamarind", "garlic", "mustard seeds", "oil"],
    steps: ["Pressure cook toor dal, chopped spinach, tomatoes, and green chillies together.", "Mash the cooked dal. Add tamarind extract and salt, simmer for 5 mins.", "Heat oil, temper mustard seeds, crushed garlic, and dried red chillies.", "Pour tempering over the dal and mix."]
  },
  {
    id: 24, name: "Goli Bajji", category: "Breakfast", type: "Veg", emoji: "🧆", image: "https://tse1.mm.bing.net/th?q=Goli%20Bajji%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 4,
    ingredients: ["maida", "yoghurt", "green chilli", "ginger", "curry leaves", "baking soda", "salt", "oil"],
    steps: ["Mix maida, sour yoghurt, chopped chillies, ginger, curry leaves, salt, and a pinch of baking soda into a thick batter.", "Rest batter for 1-2 hours.", "Heat oil for deep frying. Drop small round portions of batter into the oil.", "Fry until golden brown and crispy. Serve with chutney."]
  },
  {
    id: 25, name: "Crispy Masala Vada", category: "Breakfast", type: "Veg", emoji: "🧆", image: "https://tse1.mm.bing.net/th?q=Crispy%20Masala%20Vada%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "40 min", servings: 4,
    ingredients: ["chana dal", "onion", "fennel seeds", "red chilli", "curry leaves", "salt", "oil"],
    steps: ["Soak chana dal for 2 hours. Drain completely.", "Coarsely grind the dal with fennel seeds and red chillies (without water).", "Mix in finely chopped onions, curry leaves, and salt.", "Shape into flat patties and deep fry until crispy and golden."]
  },
  {
    id: 26, name: "Brinjal Curry (Ennai Kathirikai)", category: "Lunch", type: "Veg", emoji: "🍆", image: "https://tse1.mm.bing.net/th?q=Brinjal%20Curry%20(Ennai%20Kathirikai)%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "40 min", servings: 3,
    ingredients: ["brinjal", "onion", "tomato", "tamarind", "coriander powder", "chilli powder", "mustard seeds", "sesame oil"],
    steps: ["Slit small brinjals into quarters keeping the stem intact.", "Heat sesame oil, temper mustard seeds, sauté onions and tomatoes.", "Add spice powders and fry the brinjals until they soften slightly.", "Add tamarind extract and salt, cover and cook until oil separates."]
  },
  {
    id: 27, name: "Raw Mango Curry", category: "Lunch", type: "Veg", emoji: "🥭", image: "https://tse1.mm.bing.net/th?q=Raw%20Mango%20Curry%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "25 min", servings: 3,
    ingredients: ["raw mango", "jaggery", "red chilli powder", "mustard seeds", "curry leaves", "oil", "salt"],
    steps: ["Peel and chop raw mango into cubes.", "Heat oil, temper mustard seeds and curry leaves.", "Add mango pieces, turmeric, chilli powder, and salt with a little water. Cook until soft.", "Add jaggery and simmer until the curry thickens to a sweet and sour glaze."]
  },
  {
    id: 28, name: "Curd Rice", category: "Lunch", type: "Veg", emoji: "🍚", image: "https://tse1.mm.bing.net/th?q=Curd%20Rice%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "15 min", servings: 2,
    ingredients: ["rice", "yoghurt", "milk", "mustard seeds", "urad dal", "ginger", "green chilli", "curry leaves", "oil"],
    steps: ["Mash cooked rice well. Mix with yoghurt, a splash of milk, and salt.", "Heat oil, temper mustard seeds, urad dal, curry leaves, ginger, and chilli.", "Pour the tempering over the curd rice and mix. Chill before serving."]
  },
  {
    id: 29, name: "Paneer Ghee Roast", category: "Dinner", type: "Veg", emoji: "🧀", image: "https://tse1.mm.bing.net/th?q=Paneer%20Ghee%20Roast%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "40 min", servings: 3,
    ingredients: ["paneer", "yoghurt", "kashmiri red chilli", "coriander seeds", "cumin", "fennel seeds", "garlic", "ghee"],
    steps: ["Dry roast chillies and whole spices, grind to a fine paste with garlic and tamarind.", "Marinate paneer cubes with yoghurt and half the paste.", "Heat generous amounts of ghee, fry the remaining paste until fragrant.", "Add marinated paneer, cook until ghee separates and paneer is coated in masala."]
  },
  {
    id: 30, name: "Mushroom Pepper Fry", category: "Dinner", type: "Veg", emoji: "🍄", image: "https://tse1.mm.bing.net/th?q=Mushroom%20Pepper%20Fry%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 2,
    ingredients: ["mushroom", "onion", "black pepper", "fennel seeds", "curry leaves", "ginger garlic paste", "oil"],
    steps: ["Clean and slice mushrooms. Coarsely crush black pepper and fennel seeds.", "Heat oil, sauté onions, curry leaves, and ginger-garlic paste.", "Add mushrooms and salt. Sauté on high heat until water evaporates.", "Add the crushed pepper-fennel powder and roast until dry."]
  },

  // Non-Veg Additions
  {
    id: 31, name: "Chettinad Chicken", category: "Dinner", type: "NonVeg", emoji: "🍗", image: "https://tse1.mm.bing.net/th?q=Chettinad%20Chicken%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "55 min", servings: 4,
    ingredients: ["chicken", "onion", "tomato", "chettinad masala", "coconut", "ginger", "garlic", "oil", "coriander"],
    steps: ["Dry roast and grind Chettinad spices into fresh masala.", "Sauté onions until golden. Add ginger-garlic paste and tomatoes.", "Add chicken and ground masala. Mix well and cook.", "Finish with fresh coconut paste and garnish with coriander."]
  },
  {
    id: 32, name: "Kerala Fish Curry", category: "Dinner", type: "NonVeg", emoji: "🐟", image: "https://tse1.mm.bing.net/th?q=Kerala%20Fish%20Curry%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "40 min", servings: 3,
    ingredients: ["fish", "coconut milk", "tamarind", "onion", "tomato", "chilli powder", "turmeric", "coriander powder", "curry leaves", "ginger", "garlic", "coconut oil"],
    steps: ["Marinate fish with turmeric and salt.", "Heat coconut oil, sauté onions, ginger-garlic paste, and spices.", "Add tomatoes and cook until soft. Add coconut milk and tamarind water.", "Add fish, simmer for 15 mins. Garnish with curry leaves."]
  },
  {
    id: 33, name: "Apollo Fish", category: "Dinner", type: "NonVeg", emoji: "🐟", image: "https://tse1.mm.bing.net/th?q=Apollo%20Fish%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "30 min", servings: 2,
    ingredients: ["boneless fish", "yoghurt", "red chilli powder", "curry leaves", "green chilli", "garlic", "corn flour", "oil"],
    steps: ["Marinate fish with ginger-garlic, salt, chilli powder, and corn flour. Deep fry until crisp.", "In a pan, heat oil, add chopped garlic, green chillies, and curry leaves.", "Add beaten yoghurt and red chilli powder. Cook until oil separates.", "Toss the fried fish in the spicy yoghurt sauce until coated."]
  },
  {
    id: 34, name: "Chicken Majestic", category: "Dinner", type: "NonVeg", emoji: "🍗", image: "https://tse1.mm.bing.net/th?q=Chicken%20Majestic%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "40 min", servings: 3,
    ingredients: ["chicken breast", "buttermilk", "mint leaves", "coriander leaves", "green chilli", "garlic", "soy sauce", "oil"],
    steps: ["Cut chicken into thin strips. Marinate in buttermilk and salt for 2 hours.", "Coat with corn flour and deep fry.", "Blend mint, coriander, and green chillies into a paste.", "Heat oil, sauté garlic, add the green paste, soy sauce, and toss the fried chicken."]
  },
  {
    id: 35, name: "Chicken Ghee Roast", category: "Dinner", type: "NonVeg", emoji: "🍗", image: "https://tse1.mm.bing.net/th?q=Chicken%20Ghee%20Roast%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "50 min", servings: 4,
    ingredients: ["chicken", "ghee", "yoghurt", "kashmiri red chilli", "coriander seeds", "cumin", "fennel seeds", "garlic", "tamarind"],
    steps: ["Dry roast whole spices and chillies, grind to a smooth paste with garlic and tamarind.", "Marinate chicken with yoghurt and a portion of the ground paste.", "Heat plenty of ghee, fry the remaining paste until fragrant.", "Add marinated chicken and slow roast in ghee until the meat is tender and coated in thick masala."]
  },
  {
    id: 36, name: "Mangalorean Fish Fry", category: "Dinner", type: "NonVeg", emoji: "🐟", image: "https://tse1.mm.bing.net/th?q=Mangalorean%20Fish%20Fry%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "25 min", servings: 2,
    ingredients: ["fish slices", "kashmiri red chilli powder", "turmeric", "tamarind paste", "rava", "rice flour", "salt", "coconut oil"],
    steps: ["Make a thick paste of chilli powder, turmeric, tamarind, and salt.", "Apply the marinade generously over the fish slices. Rest for 15 mins.", "Mix rava (semolina) and rice flour. Coat the marinated fish in this mixture.", "Shallow fry in coconut oil until crispy on both sides."]
  },
  {
    id: 37, name: "Prawn Rava Fry (Mangalorean Style)", category: "Dinner", type: "NonVeg", emoji: "🍤", image: "https://tse1.mm.bing.net/th?q=Prawn%20Rava%20Fry%20(Mangalorean%20Style)%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 2,
    ingredients: ["prawns", "kashmiri red chilli powder", "turmeric", "lemon juice", "rava", "rice flour", "salt", "coconut oil"],
    steps: ["Clean and devein prawns. Marinate with chilli powder, turmeric, lemon juice, and salt.", "Let it rest for 10 minutes.", "Mix rava and rice flour on a plate. Roll each prawn in the mixture until well coated.", "Shallow fry in hot coconut oil for 2-3 minutes per side until crisp and pink."]
  },
  {
    id: 38, name: "Rava Pomfret Fish Fry", category: "Dinner", type: "NonVeg", emoji: "🐟", image: "https://tse1.mm.bing.net/th?q=Rava%20Pomfret%20Fish%20Fry%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "30 min", servings: 2,
    ingredients: ["pomfret fish", "ginger garlic paste", "red chilli powder", "turmeric", "lemon", "rava", "salt", "oil"],
    steps: ["Clean the pomfret and make slits on both sides.", "Make a paste of ginger-garlic, chilli powder, turmeric, salt, and lemon juice. Apply to the fish.", "Coat the marinated fish thoroughly with rava (semolina).", "Shallow fry in a wide pan until the crust is golden and fish is cooked inside."]
  },
  {
    id: 39, name: "Andhra Chilli Chicken", category: "Dinner", type: "NonVeg", emoji: "🍗", image: "https://tse1.mm.bing.net/th?q=Andhra%20Chilli%20Chicken%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "40 min", servings: 4,
    ingredients: ["chicken", "green chilli", "onion", "ginger garlic paste", "soy sauce", "vinegar", "curry leaves", "oil"],
    steps: ["Make a paste of plenty of green chillies.", "Heat oil, sauté onions, curry leaves, and ginger-garlic paste.", "Add the green chilli paste and chicken. Cook on high heat to sear.", "Add soy sauce, a splash of vinegar, and salt. Cook until chicken is tender and coated in a spicy green semi-gravy."]
  },
  {
    id: 40, name: "Chicken Curry", category: "Dinner", type: "NonVeg", emoji: "🥘", image: "https://tse1.mm.bing.net/th?q=Chicken%20Curry%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "45 min", servings: 4,
    ingredients: ["chicken", "onion", "tomato", "ginger garlic paste", "chicken masala", "coconut milk", "oil", "coriander"],
    steps: ["Heat oil, sauté onions until golden. Add ginger-garlic paste and cook.", "Add chopped tomatoes and cook until mushy. Add chicken masala, turmeric, and chilli powder.", "Add chicken pieces and sear well. Add water, cover and cook.", "Finish with a splash of coconut milk and garnish with coriander."]
  },
  {
    id: 41, name: "Egg Curry", category: "Lunch", type: "NonVeg", emoji: "🥚", image: "images/egg_curry.png", time: "30 min", servings: 3,
    ingredients: ["egg", "onion", "tomato", "ginger garlic paste", "garam masala", "turmeric", "oil", "coriander"],
    steps: ["Hard boil the eggs, peel, and make shallow slits.", "Heat oil, sauté finely chopped onions and ginger-garlic paste.", "Add tomato puree, turmeric, chilli powder, and garam masala. Cook until oil separates.", "Add water to make gravy, drop in the boiled eggs, and simmer for 5 mins."]
  },
  {
    id: 42, name: "Chicken Biryani", category: "Dinner", type: "NonVeg", emoji: "🍚", image: "https://tse1.mm.bing.net/th?q=Chicken%20Biryani%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "90 min", servings: 5,
    ingredients: ["basmati rice", "chicken", "yoghurt", "onion", "biryani masala", "mint leaves", "coriander leaves", "ghee", "whole spices"],
    steps: ["Marinate chicken in yoghurt, biryani masala, ginger-garlic paste, and mint for 2 hours.", "Parboil basmati rice with whole spices until 70% cooked. Drain.", "In a heavy pot, layer the marinated chicken at the bottom. Top with parboiled rice, fried onions, and ghee.", "Seal the pot and cook on 'dum' (low heat) for 40 minutes."]
  },
  {
    id: 43, name: "Kerala Egg Roast", category: "Breakfast", type: "NonVeg", emoji: "🥚", image: "images/kerala_egg_roast.png", time: "25 min", servings: 2,
    ingredients: ["egg", "onion", "tomato", "ginger", "garlic", "curry leaves", "fennel powder", "coconut oil"],
    steps: ["Hard boil eggs, peel, and halve them.", "Heat coconut oil, sauté thinly sliced onions until caramelized and brown.", "Add crushed ginger-garlic, curry leaves, tomatoes, and spice powders (including fennel).", "Cook until it forms a thick, dark jammy base. Gently fold in the boiled eggs."]
  },
  {
    id: 44, name: "Chicken Sukka", category: "Dinner", type: "NonVeg", emoji: "🍗", image: "https://tse1.mm.bing.net/th?q=Chicken%20Sukka%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "45 min", servings: 4,
    ingredients: ["chicken", "coconut", "dry red chilli", "coriander seeds", "cumin", "garlic", "onion", "curry leaves"],
    steps: ["Dry roast coconut, chillies, coriander seeds, and cumin. Coarsely grind.", "Heat oil, sauté onions and curry leaves. Add chicken and cook until it releases water.", "Add the freshly ground coconut-spice mix.", "Cook uncovered until all the moisture evaporates and the chicken is dry and intensely flavored."]
  },
  {
    id: 45, name: "Mutton Biryani", category: "Dinner", type: "NonVeg", emoji: "🍚", image: "https://tse1.mm.bing.net/th?q=Mutton%20Biryani%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "120 min", servings: 5,
    ingredients: ["basmati rice", "mutton", "yoghurt", "onion", "biryani masala", "mint leaves", "coriander leaves", "ghee", "whole spices"],
    steps: ["Marinate mutton in yoghurt and spices. Pressure cook the mutton until 80% tender.", "Parboil basmati rice with whole spices.", "In a large pot, layer the cooked mutton with its gravy at the bottom, followed by the rice, fried onions, mint, and ghee.", "Seal and cook on dum for 30 minutes to allow flavors to meld."]
  },
  {
    id: 46, name: "Sweet Pongal", category: "Dessert", type: "Veg", emoji: "🍯", image: "https://tse1.mm.bing.net/th?q=Sweet%20Pongal%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "30 min", servings: 4,
    ingredients: ["rice", "moong dal", "jaggery", "ghee", "cashews", "raisins", "cardamom"],
    steps: ["Dry roast moong dal slightly. Pressure cook rice and dal together until very soft.", "Melt jaggery with a little water and strain it.", "Mix the cooked rice-dal with jaggery syrup and simmer.", "Heat ghee, fry cashews and raisins, and pour over the pongal. Add cardamom powder."]
  },
  {
    id: 47, name: "Mysore Pak", category: "Dessert", type: "Veg", emoji: "🧈", image: "https://tse1.mm.bing.net/th?q=Mysore%20Pak%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "45 min", servings: 4,
    ingredients: ["besan", "sugar", "ghee", "water"],
    steps: ["Roast besan lightly to remove raw smell.", "Make a sugar syrup of one-string consistency.", "Gradually add besan to the syrup, stirring continuously.", "Pour in hot ghee in batches until the mixture becomes frothy and leaves the sides. Pour into a greased tray and cut when warm."]
  },
  {
    id: 48, name: "Rava Kesari", category: "Dessert", type: "Veg", emoji: "🥣", image: "https://tse1.mm.bing.net/th?q=Rava%20Kesari%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "20 min", servings: 4,
    ingredients: ["rava", "sugar", "ghee", "water", "cashews", "raisins", "cardamom", "food color"],
    steps: ["Roast rava in ghee until fragrant. Set aside.", "Fry cashews and raisins in ghee.", "Boil water with food color. Slowly whisk in the roasted rava to prevent lumps.", "Cook until water is absorbed, then add sugar and plenty of ghee. Mix until it leaves the sides of the pan."]
  },
  {
    id: 49, name: "Chocolate Cake", category: "Dessert", type: "Veg", emoji: "🍰", image: "https://tse1.mm.bing.net/th?q=Chocolate%20Cake%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "60 min", servings: 8,
    ingredients: ["flour", "cocoa powder", "sugar", "baking powder", "milk", "oil", "vanilla extract", "salt"],
    steps: ["Preheat oven. Mix dry ingredients (flour, cocoa, sugar, baking powder, salt) in a bowl.", "Add wet ingredients (milk, oil, vanilla). Mix until smooth.", "Pour batter into a greased baking pan.", "Bake for 35-40 minutes until a toothpick comes out clean. Let cool before slicing."]
  },
  {
    id: 50, name: "Vanilla Ice Cream", category: "Dessert", type: "Veg", emoji: "🍨", image: "https://tse1.mm.bing.net/th?q=Vanilla%20Ice%20Cream%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "10 min", servings: 4,
    ingredients: ["heavy cream", "condensed milk", "vanilla extract"],
    steps: ["Whip the heavy cream until soft peaks form.", "Gently fold in the condensed milk and vanilla extract.", "Pour the mixture into a container, cover tightly.", "Freeze for at least 6 hours or overnight before scooping."]
  },
  {
    id: 51, name: "Apple Pie", category: "Dessert", type: "Veg", emoji: "🥧", image: "https://tse1.mm.bing.net/th?q=Apple%20Pie%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "90 min", servings: 6,
    ingredients: ["pie crust", "apple", "sugar", "cinnamon", "nutmeg", "butter", "lemon juice"],
    steps: ["Peel and slice apples. Toss with sugar, cinnamon, nutmeg, and lemon juice.", "Line a pie dish with one pie crust. Fill with the apple mixture and dot with butter.", "Cover with the second crust, crimp edges, and cut slits in the top.", "Bake until crust is golden and filling is bubbly."]
  },
  {
    id: 52, name: "Gulab Jamun", category: "Dessert", type: "Veg", emoji: "🍯", image: "https://tse1.mm.bing.net/th?q=Gulab%20Jamun%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "45 min", servings: 6,
    ingredients: ["milk powder", "flour", "ghee", "milk", "sugar", "water", "cardamom", "oil"],
    steps: ["Make sugar syrup by boiling sugar, water, and cardamom until slightly sticky.", "Mix milk powder, flour, and a little ghee. Add milk to form a soft dough.", "Roll dough into small, smooth balls without cracks.", "Deep fry balls on low heat until dark brown. Soak in warm sugar syrup for 2 hours."]
  },
  {
    id: 53, name: "Jalebi", category: "Dessert", type: "Veg", emoji: "🥨", image: "https://tse1.mm.bing.net/th?q=Jalebi%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "60 min", servings: 4,
    ingredients: ["maida", "corn flour", "yoghurt", "baking soda", "sugar", "water", "saffron", "oil"],
    steps: ["Mix maida, corn flour, yoghurt, and baking soda into a thick batter. Ferment slightly.", "Make a warm sugar syrup with saffron.", "Pipe the batter in spirals into hot oil and fry until crisp.", "Immediately dip the hot fried jalebis into the warm syrup for 1 minute."]
  },
  {
    id: 54, name: "Laddu", category: "Dessert", type: "Veg", emoji: "🧆", image: "https://tse1.mm.bing.net/th?q=Laddu%20indian%20food%20photography&w=400&h=300&c=7&rs=1", time: "45 min", servings: 6,
    ingredients: ["besan", "sugar", "ghee", "water", "cardamom", "cashews"],
    steps: ["Make a thick batter of besan and water. Fry tiny droplets (boondi) in hot oil.", "Prepare a sticky sugar syrup with cardamom.", "Mix the fried boondi into the warm syrup. Add roasted cashews.", "Let it cool slightly, then shape the mixture into round laddus."]
  },
  {"id":55,"name":"Peanut Chutney (No Coconut)","category":"Breakfast","type":"Veg","emoji":"🥜","time":"10 min","servings":4,"ingredients":["peanuts","dry red chilli","garlic","tamarind","cumin","oil","mustard seeds","curry leaves","salt"],"steps":["Dry roast peanuts until the skin peels off easily. Remove the skin.","Sauté red chillies, garlic, and cumin in a little oil.","Grind roasted peanuts, sautéed spices, tamarind, and salt with water into a smooth paste.","Temper with mustard seeds and curry leaves."],"image":"https://tse1.mm.bing.net/th?q=Peanut%20Chutney%20(No%20Coconut)%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":56,"name":"Crab Curry","category":"Dinner","type":"NonVeg","emoji":"🦀","time":"45 min","servings":4,"ingredients":["crab","onion","tomato","coconut","fennel seeds","black pepper","ginger garlic paste","coriander powder","chilli powder","oil"],"steps":["Clean and wash the crabs thoroughly.","Dry roast coconut, fennel, and black pepper, then grind to a smooth paste.","Sauté onions, ginger-garlic paste, and tomatoes. Add spice powders.","Add crabs and water. Simmer until cooked, then finish with the coconut paste."],"image":"https://tse1.mm.bing.net/th?q=Crab%20Curry%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":57,"name":"Butter Chicken Masala","category":"Dinner","type":"NonVeg","emoji":"🍗","time":"50 min","servings":4,"ingredients":["chicken","butter","tomato","onion","cashews","ginger garlic paste","kashmiri red chilli","garam masala","heavy cream","kasuri methi"],"steps":["Marinate and sear the chicken pieces. Set aside.","In the same pan, cook onions, tomatoes, cashews, and spices until soft. Blend into a smooth puree.","Strain the puree back into the pan, add butter and cooked chicken.","Simmer until thick. Finish with heavy cream and crushed kasuri methi."],"image":"https://tse1.mm.bing.net/th?q=Butter%20Chicken%20Masala%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":58,"name":"Paneer Butter Masala","category":"Dinner","type":"Veg","emoji":"🧀","time":"40 min","servings":4,"ingredients":["paneer","butter","tomato","onion","cashews","ginger garlic paste","kashmiri red chilli","garam masala","heavy cream","kasuri methi"],"steps":["Sauté onions, tomatoes, and cashews until soft. Blend into a smooth, silky puree.","Heat butter, add ginger-garlic paste and the puree. Cook until oil separates.","Add spice powders and salt. Simmer for 10 minutes.","Add paneer cubes, heavy cream, and kasuri methi. Gently mix and serve."],"image":"https://tse1.mm.bing.net/th?q=Paneer%20Butter%20Masala%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":59,"name":"Chicken 65","category":"Dinner","type":"NonVeg","emoji":"🌶️","time":"30 min","servings":3,"ingredients":["chicken","yoghurt","corn flour","rice flour","ginger garlic paste","red chilli powder","curry leaves","green chilli","oil"],"steps":["Marinate bite-sized chicken pieces in yoghurt, ginger-garlic, spices, and flours.","Deep fry the chicken until incredibly crispy and cooked through.","In a separate pan, heat a little oil and temper with curry leaves and slit green chillies.","Toss the fried chicken in the tempering for an extra spicy kick."],"image":"https://tse1.mm.bing.net/th?q=Chicken%2065%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":60,"name":"Corn Pakoda","category":"Breakfast","type":"Veg","emoji":"🌽","time":"20 min","servings":3,"ingredients":["sweet corn","besan","rice flour","onion","green chilli","coriander leaves","cumin","oil","salt"],"steps":["Crush half the sweet corn kernels slightly and keep the rest whole.","Mix with besan, rice flour, chopped onions, chillies, cumin, and salt.","Add just enough water to bind the mixture.","Drop small clusters into hot oil and deep fry until golden brown and crispy."],"image":"https://tse1.mm.bing.net/th?q=Corn%20Pakoda%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":61,"name":"Vangi Bath","category":"Lunch","type":"Veg","emoji":"🍆","time":"35 min","servings":3,"ingredients":["rice","brinjal","vangi bath powder","tamarind","peanuts","chana dal","urad dal","mustard seeds","curry leaves","oil"],"steps":["Cook rice so the grains remain separate. Spread on a plate to cool.","Slice brinjals thinly. Sauté in oil with turmeric until soft.","Add vangi bath powder and tamarind extract. Cook until thick.","Mix the spiced brinjal paste gently into the cooled rice. Temper with peanuts and dals."],"image":"https://tse1.mm.bing.net/th?q=Vangi%20Bath%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":62,"name":"Ghee Rice","category":"Lunch","type":"Veg","emoji":"🍚","time":"25 min","servings":4,"ingredients":["basmati rice","ghee","onion","cashews","raisins","cinnamon","cardamom","cloves","water"],"steps":["Wash and soak basmati rice for 30 minutes.","Heat ghee, fry cashews and raisins. Set aside. In the same ghee, fry sliced onions until crispy.","Temper whole spices, add drained rice, and gently roast for 2 minutes.","Add boiling water and salt. Cook until water is absorbed and rice is fluffy. Garnish with fried onions and nuts."],"image":"https://tse1.mm.bing.net/th?q=Ghee%20Rice%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":63,"name":"Upma","category":"Breakfast","type":"Veg","emoji":"🥣","time":"20 min","servings":3,"ingredients":["rava","onion","green chilli","ginger","mustard seeds","urad dal","chana dal","curry leaves","water","oil"],"steps":["Dry roast rava until fragrant. Set aside.","Heat oil, temper mustard seeds, dals, curry leaves, ginger, and chillies.","Add chopped onions and sauté until translucent.","Add water and salt. Bring to a rolling boil. Slowly whisk in the roasted rava to avoid lumps. Cover and cook."],"image":"https://tse1.mm.bing.net/th?q=Upma%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":64,"name":"Puliyogare","category":"Lunch","type":"Veg","emoji":"🍛","time":"40 min","servings":4,"ingredients":["rice","tamarind","jaggery","peanuts","sesame seeds","puliyogare powder","mustard seeds","curry leaves","dry red chilli","oil"],"steps":["Cook rice so grains are separate and cool it down completely.","Make a thick paste (gojju) by boiling tamarind extract, jaggery, and puliyogare powder until oil separates.","Temper mustard seeds, peanuts, red chillies, and curry leaves.","Mix the tempering and the thick tamarind paste thoroughly with the cooled rice. Let it rest before serving."],"image":"https://tse1.mm.bing.net/th?q=Puliyogare%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":65,"name":"Mint Chutney","category":"Breakfast","type":"Veg","emoji":"🌿","time":"10 min","servings":4,"ingredients":["mint leaves","coriander leaves","green chilli","ginger","lemon juice","salt","water"],"steps":["Wash mint and coriander leaves thoroughly.","Place the herbs in a blender along with green chillies, ginger, and salt.","Add a little water and blend to a smooth paste.","Stir in lemon juice to retain the bright green color."],"image":"https://tse1.mm.bing.net/th?q=Mint%20Chutney%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":66,"name":"Akki Roti","category":"Breakfast","type":"Veg","emoji":"🫓","time":"30 min","servings":3,"ingredients":["rice flour","onion","green chilli","coriander leaves","cumin","coconut","water","oil"],"steps":["Mix rice flour with finely chopped onions, chillies, coriander, grated coconut, and cumin.","Add warm water gradually to form a soft, pliable dough.","Take a portion and pat it directly onto a greased tawa or banana leaf to form a thin circle.","Cook on medium heat with a little oil until crispy spots appear on both sides."],"image":"https://tse1.mm.bing.net/th?q=Akki%20Roti%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":67,"name":"Pickle","category":"Lunch","type":"Veg","emoji":"🥭","time":"15 min","servings":10,"ingredients":["raw mango","mustard powder","red chilli powder","fenugreek powder","garlic","salt","sesame oil"],"steps":["Chop raw mango into small pieces and wipe completely dry.","Mix mustard powder, red chilli powder, roasted fenugreek powder, and salt.","Combine the spice mix with the mango pieces and crushed garlic.","Heat sesame oil, let it cool completely, and pour over the mangoes. Mix well and store."],"image":"https://tse1.mm.bing.net/th?q=Pickle%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":68,"name":"Beetroot Thoran","category":"Lunch","type":"Veg","emoji":"🥗","time":"20 min","servings":4,"ingredients":["beetroot","coconut","green chilli","cumin","mustard seeds","urad dal","curry leaves","coconut oil"],"steps":["Grate the beetroot finely.","Coarsely crush grated coconut, green chillies, and cumin seeds.","Heat coconut oil, temper mustard seeds, urad dal, and curry leaves.","Add grated beetroot and salt. Cook for 5 mins, then stir in the coconut mixture and cook until dry."],"image":"https://tse1.mm.bing.net/th?q=Beetroot%20Thoran%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":69,"name":"Mysore Bonda","category":"Breakfast","type":"Veg","emoji":"🧆","time":"30 min","servings":4,"ingredients":["maida","rice flour","yoghurt","green chilli","ginger","cumin","baking soda","oil","salt"],"steps":["Whisk yoghurt until smooth. Add maida, a little rice flour, salt, and baking soda.","Mix in chopped chillies, ginger, and cumin. Beat the batter well to incorporate air.","Let the batter rest for 15 minutes.","Drop round portions of the batter into hot oil and deep fry until perfectly golden."],"image":"https://tse1.mm.bing.net/th?q=Mysore%20Bonda%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":70,"name":"Beans Poriyal","category":"Lunch","type":"Veg","emoji":"🫘","time":"15 min","servings":3,"ingredients":["green beans","coconut","mustard seeds","urad dal","dry red chilli","curry leaves","oil","salt"],"steps":["Chop green beans finely and steam them until tender but crisp.","Heat oil, temper mustard seeds, urad dal, red chillies, and curry leaves.","Add the cooked beans and toss well.","Garnish generously with fresh grated coconut and serve immediately."],"image":"https://tse1.mm.bing.net/th?q=Beans%20Poriyal%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":71,"name":"Cabbage Curry","category":"Lunch","type":"Veg","emoji":"🥬","time":"15 min","servings":3,"ingredients":["cabbage","green peas","onion","green chilli","mustard seeds","chana dal","turmeric","oil","coconut"],"steps":["Shred the cabbage finely.","Heat oil, temper mustard seeds and chana dal. Sauté onions and green chillies.","Add cabbage, green peas, turmeric, and salt. Sauté on medium heat.","Cover and cook in its own steam for 10 mins. Finish with grated coconut."],"image":"https://tse1.mm.bing.net/th?q=Cabbage%20Curry%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":72,"name":"Cheese Dosa","category":"Breakfast","type":"Veg","emoji":"🧀","time":"15 min","servings":2,"ingredients":["dosa batter","cheese","butter","onion","coriander leaves"],"steps":["Spread a thin layer of dosa batter on a hot tawa.","Add butter around the edges.","Sprinkle finely chopped onions, coriander, and a generous amount of grated cheese over the top.","Cook until the cheese melts and the bottom is crispy. Fold and serve hot."],"image":"https://tse1.mm.bing.net/th?q=Cheese%20Dosa%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":73,"name":"Chicken Dum Biryani","category":"Dinner","type":"NonVeg","emoji":"🍚","time":"90 min","servings":5,"ingredients":["basmati rice","chicken","yoghurt","onion","biryani masala","mint leaves","coriander leaves","ghee","saffron","whole spices"],"steps":["Marinate chicken overnight in yoghurt, spices, mint, coriander, and fried onions.","Parboil basmati rice with whole spices until 70% done.","In a heavy-bottomed pot, layer the raw marinated chicken, then the parboiled rice.","Top with saffron milk, ghee, and fried onions. Seal tightly with dough and cook on Dum (low heat) for 45 minutes."],"image":"https://tse1.mm.bing.net/th?q=Chicken%20Dum%20Biryani%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":74,"name":"Egg Burji","category":"Breakfast","type":"NonVeg","emoji":"🍳","time":"15 min","servings":2,"ingredients":["egg","onion","tomato","green chilli","coriander leaves","turmeric","chilli powder","oil"],"steps":["Heat oil and sauté finely chopped onions and green chillies until soft.","Add tomatoes and cook until mushy. Stir in turmeric and chilli powder.","Crack the eggs directly into the pan and scramble quickly on high heat.","Cook until eggs are set but soft. Garnish with coriander leaves."],"image":"https://tse1.mm.bing.net/th?q=Egg%20Burji%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":75,"name":"Soya Chunks Curry","category":"Dinner","type":"Veg","emoji":"🍲","time":"30 min","servings":3,"ingredients":["soya chunks","onion","tomato","ginger garlic paste","garam masala","coriander powder","kasuri methi","oil"],"steps":["Boil soya chunks in salted water until soft. Squeeze out excess water.","Sauté onions and ginger-garlic paste until brown. Add tomatoes and cook to a paste.","Add spices and a little water to form a thick gravy.","Toss in the soya chunks, simmer for 10 minutes, and finish with kasuri methi."],"image":"https://tse1.mm.bing.net/th?q=Soya%20Chunks%20Curry%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":76,"name":"Mirchi Bajji","category":"Breakfast","type":"Veg","emoji":"🌶️","time":"25 min","servings":4,"ingredients":["large green chilli","besan","rice flour","ajwain","baking soda","tamarind paste","oil","salt"],"steps":["Slit the green chillies, remove seeds, and stuff lightly with tamarind paste and salt.","Make a thick batter with besan, rice flour, ajwain, salt, and a pinch of baking soda.","Dip each stuffed chilli into the batter to coat completely.","Deep fry in hot oil until golden and crispy."],"image":"https://tse1.mm.bing.net/th?q=Mirchi%20Bajji%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":77,"name":"Omelette","category":"Breakfast","type":"NonVeg","emoji":"🍳","time":"10 min","servings":1,"ingredients":["egg","onion","green chilli","coriander leaves","black pepper","oil","salt"],"steps":["Beat eggs in a bowl until frothy.","Add finely chopped onions, green chillies, coriander, salt, and pepper.","Heat a pan with oil, pour the egg mixture and spread evenly.","Cook until the bottom is set, flip, and cook the other side."],"image":"https://tse1.mm.bing.net/th?q=Omelette%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":78,"name":"Paneer 65","category":"Dinner","type":"Veg","emoji":"🧀","time":"30 min","servings":3,"ingredients":["paneer","yoghurt","corn flour","rice flour","ginger garlic paste","red chilli powder","curry leaves","green chilli","oil"],"steps":["Marinate paneer cubes in yoghurt, ginger-garlic paste, spices, and flours.","Deep fry or shallow fry the paneer until crisp.","In a pan, heat a little oil, temper with curry leaves and green chillies.","Toss the crispy paneer in the tempering and serve immediately."],"image":"https://tse1.mm.bing.net/th?q=Paneer%2065%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":79,"name":"Paneer Roti","category":"Breakfast","type":"Veg","emoji":"🫓","time":"25 min","servings":3,"ingredients":["whole wheat flour","paneer","onion","green chilli","coriander leaves","garam masala","ghee","water"],"steps":["Knead whole wheat flour into a soft dough and let it rest.","Prepare the filling by mixing grated paneer with chopped onions, chillies, coriander, and spices.","Roll out a dough ball, place the filling inside, seal, and roll it out gently.","Cook on a hot tawa with ghee until brown spots appear on both sides."],"image":"https://tse1.mm.bing.net/th?q=Paneer%20Roti%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":80,"name":"Ragi Mudde","category":"Lunch","type":"Veg","emoji":"🧆","time":"20 min","servings":2,"ingredients":["ragi flour","water","ghee","salt"],"steps":["Boil water in a heavy-bottomed vessel with a pinch of salt and a spoonful of ragi flour.","When boiling, add the remaining ragi flour all at once without stirring.","Let it cook for 2 mins, then stir vigorously with a wooden stick to remove lumps.","Cook until it forms a smooth mass. Wet your hands and shape it into large balls. Serve with saaru/curry."],"image":"https://tse1.mm.bing.net/th?q=Ragi%20Mudde%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":81,"name":"Chicken Sambar","category":"Lunch","type":"NonVeg","emoji":"🍗","time":"45 min","servings":4,"ingredients":["chicken","toor dal","onion","tomato","tamarind","sambar powder","mustard seeds","curry leaves","oil","coriander"],"steps":["Pressure cook toor dal until mushy.","In a large pot, sauté onions, tomatoes, and chicken pieces until browned.","Add sambar powder, tamarind extract, and cooked dal. Adjust consistency with water.","Simmer until chicken is tender. Temper with mustard seeds and curry leaves."],"image":"chicken_sambar.png"},
  {"id":82,"name":"Mutton Sambar","category":"Lunch","type":"NonVeg","emoji":"🍲","time":"55 min","servings":4,"ingredients":["mutton","toor dal","onion","tomato","tamarind","sambar powder","mustard seeds","curry leaves","oil","coriander"],"steps":["Pressure cook mutton pieces with turmeric and salt until 80% cooked. Pressure cook toor dal separately.","Sauté onions and tomatoes, add the cooked mutton and its broth.","Add sambar powder, tamarind water, and the mashed dal.","Simmer until mutton is fully tender and flavors meld. Temper and garnish."],"image":"mutton_sambar.png"},
  {"id":83,"name":"Mutton Curry","category":"Dinner","type":"NonVeg","emoji":"🥘","time":"60 min","servings":4,"ingredients":["mutton","onion","tomato","ginger garlic paste","meat masala","coriander powder","coconut paste","oil"],"steps":["Heat oil, sauté onions until deep golden brown. Add ginger-garlic paste.","Add mutton pieces and sear well. Add chopped tomatoes and all spice powders.","Pressure cook with a little water until the mutton is soft.","Stir in coconut paste, simmer for 10 minutes until the gravy thickens."],"image":"https://tse1.mm.bing.net/th?q=Mutton%20Curry%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":84,"name":"Mutton Sukka","category":"Dinner","type":"NonVeg","emoji":"🥩","time":"50 min","servings":4,"ingredients":["mutton","coconut","dry red chilli","coriander seeds","cumin","garlic","onion","curry leaves","oil"],"steps":["Dry roast coconut, red chillies, and whole spices. Grind into a coarse powder.","Pressure cook mutton with a little salt and turmeric until tender.","Heat oil in a pan, sauté onions and curry leaves. Add the cooked mutton without the broth.","Add the ground coconut-spice mix and roast until all moisture dries up and meat is coated."],"image":"https://tse1.mm.bing.net/th?q=Mutton%20Sukka%20indian%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":85,"name":"Pani Puri","category":"Chaats","type":"Veg","emoji":"🥙","time":"30 min","servings":4,"ingredients":["puri","potato","chickpeas","mint leaves","coriander leaves","tamarind chutney","green chilli","chaat masala","black salt","boondi"],"steps":["Prepare the spicy mint water by blending mint, coriander, chillies, and spices. Strain and chill.","Mash boiled potatoes and chickpeas with chaat masala.","Crack open a puri, add a spoonful of potato filling, a drop of tamarind chutney.","Dip into the spicy mint water and eat immediately."],"image":"https://tse1.mm.bing.net/th?q=Pani%20Puri%20indian%20street%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":86,"name":"Samosa Chaat","category":"Chaats","type":"Veg","emoji":"🥟","time":"20 min","servings":2,"ingredients":["samosa","chole","yoghurt","tamarind chutney","green chutney","onion","coriander leaves","sev","chaat masala"],"steps":["Crush hot samosas into a serving bowl.","Pour warm chole (chickpea curry) over the crushed samosas.","Drizzle generously with whisked yoghurt, sweet tamarind chutney, and spicy green chutney.","Garnish with chopped onions, fresh coriander, chaat masala, and a handful of crispy sev."],"image":"https://tse1.mm.bing.net/th?q=Samosa%20Chaat%20indian%20street%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":87,"name":"Bhel Puri","category":"Chaats","type":"Veg","emoji":"🥗","time":"15 min","servings":3,"ingredients":["puffed rice","sev","onion","tomato","potato","tamarind chutney","green chutney","coriander leaves","chaat masala","peanuts"],"steps":["In a large bowl, mix puffed rice, roasted peanuts, and fine sev.","Add finely chopped onions, tomatoes, and boiled potatoes.","Mix in tamarind chutney and green chutney just before serving.","Toss everything together quickly, garnish with coriander and more sev. Serve immediately before it gets soggy."],"image":"https://tse1.mm.bing.net/th?q=Bhel%20Puri%20indian%20street%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":88,"name":"Virgin Mojito","category":"Mojito","type":"Veg","emoji":"🍹","time":"5 min","servings":2,"ingredients":["mint leaves","lemon","sugar syrup","soda water","ice cubes","black salt"],"steps":["In a sturdy glass, muddle fresh mint leaves and lemon wedges together to release the oils.","Add sugar syrup and a pinch of black salt.","Fill the glass to the brim with crushed ice or ice cubes.","Top up with chilled soda water. Stir well and garnish with a lemon slice and mint sprig."],"image":"https://tse1.mm.bing.net/th?q=Virgin%20Mojito%20indian%20street%20food%20photography&w=400&h=300&c=7&rs=1"},
  {"id":89,"name":"Fresh Orange Juice","category":"Juice","type":"Veg","emoji":"🍊","time":"5 min","servings":2,"ingredients":["orange","sugar","ice cubes","black salt"],"steps":["Peel the oranges and remove the seeds to prevent bitterness.","Blend the orange segments with a little sugar and a pinch of black salt.","Strain the juice if you prefer it without pulp.","Serve immediately over ice cubes."],"image":"fresh_orange_juice.png"},
  {"id":90,"name":"Watermelon Juice","category":"Juice","type":"Veg","emoji":"🍉","time":"5 min","servings":2,"ingredients":["watermelon","mint leaves","lemon juice","ice cubes","black salt"],"steps":["Cut watermelon into chunks and remove the seeds.","Blend the watermelon chunks with a few mint leaves and a dash of lemon juice.","Add a tiny pinch of black salt for enhanced flavor.","Pour over ice and serve chilled."],"image":"watermelon_juice.png"},
  {
    "id": 91, "name": "Sev Puri", "category": "Chaats", "type": "Veg", "emoji": "🍱", "time": "20 min", "servings": 2,
    "ingredients": ["puri", "potato", "onion", "sev", "tamarind chutney", "green chutney", "pomegranate", "chaat masala"],
    "steps": ["Arrange puris on a plate.", "Place a small amount of mashed potato and chopped onion on each puri.", "Drizzle tamarind and green chutneys.", "Generously top with sev, pomegranate seeds, and chaat masala. Serve immediately."] ,
    "image": "images/sev_puri.png"
  },
  {
    "id": 92, "name": "Dahi Puri", "category": "Chaats", "type": "Veg", "emoji": "🥙", "time": "25 min", "servings": 2,
    "ingredients": ["puri", "potato", "chickpeas", "yoghurt", "tamarind chutney", "green chutney", "sev", "pomegranate", "cumin powder"],
    "steps": ["Crack open the top of the puris.", "Fill each with boiled potatoes and chickpeas.", "Pour whisked sweet yoghurt into each puri until full.", "Top with chutneys, sev, pomegranate, and a pinch of roasted cumin powder."] ,
    "image": "https://tse1.mm.bing.net/th?q=Dahi%20Puri%20indian%20street%20food%20photography&w=400&h=300&c=7&rs=1"
  },
  {
    "id": 93, "name": "Papdi Chaat", "category": "Chaats", "type": "Veg", "emoji": "🥗", "time": "20 min", "servings": 2,
    "ingredients": ["papdi", "potato", "chickpeas", "yoghurt", "tamarind chutney", "green chutney", "sev", "coriander leaves"],
    "steps": ["Arrange papdis on a serving tray.", "Topped with chopped potatoes and boiled chickpeas.", "Drizzle generous amounts of sweet yoghurt and both chutneys.", "Garnish with sev and fresh coriander leaves."] ,
    "image": "https://tse1.mm.bing.net/th?q=Papdi%20Chaat%20indian%20street%20food%20photography&w=400&h=300&c=7&rs=1"
  },
  {
    "id": 94, "name": "Aloo Tikki Chaat", "category": "Chaats", "type": "Veg", "emoji": "🍘", "time": "30 min", "servings": 2,
    "ingredients": ["potato", "peas", "yoghurt", "tamarind chutney", "green chutney", "onion", "sev", "chaat masala"],
    "steps": ["Shallow fry potato patties (tikkis) until golden and crispy.", "Place tikkis in a bowl and lightly crush them.", "Top with warm chole or just whisked yoghurt and chutneys.", "Garnish with onions, sev, and chaat masala."] ,
    "image": "https://tse1.mm.bing.net/th?q=Aloo%20Tikki%20Chaat%20indian%20street%20food%20photography&w=400&h=300&c=7&rs=1"
  },
  {
    "id": 95, "name": "Strawberry Mojito", "category": "Mojito", "type": "Veg", "emoji": "🍓", "time": "10 min", "servings": 2,
    "ingredients": ["strawberry", "mint leaves", "lemon", "sugar syrup", "soda water", "ice cubes"],
    "steps": ["Muddle fresh strawberries, mint leaves, and lemon slices in a glass.", "Add sugar syrup and stir well.", "Fill the glass with ice cubes.", "Top with chilled soda water and garnish with a strawberry slice."] ,
    "image": "https://tse1.mm.bing.net/th?q=Strawberry%20Mojito%20photography&w=400&h=300&c=7&rs=1"
  },
  {
    "id": 96, "name": "Blueberry Mojito", "category": "Mojito", "type": "Veg", "emoji": "🫐", "time": "10 min", "servings": 2,
    "ingredients": ["blueberry", "mint leaves", "lemon", "sugar syrup", "soda water", "ice cubes"],
    "steps": ["Muddle blueberries, mint, and lemon in a glass to release juices.", "Add sugar syrup and stir.", "Add plenty of crushed ice.", "Top with soda water and serve chilled."] ,
    "image": "https://tse1.mm.bing.net/th?q=Blueberry%20Mojito%20photography&w=400&h=300&c=7&rs=1"
  },
  {
    "id": 97, "name": "Mango Juice", "category": "Juice", "type": "Veg", "emoji": "🥭", "time": "10 min", "servings": 2,
    "ingredients": ["mango", "sugar", "ice cubes", "water"],
    "steps": ["Peel and chop fresh mangoes.", "Blend mango pulp with sugar and a little water until smooth.", "Strain if necessary for a silkier texture.", "Serve chilled over ice."] ,
    "image": "https://tse1.mm.bing.net/th?q=Mango%20Juice%20photography&w=400&h=300&c=7&rs=1"
  },
  {
    "id": 98, "name": "Pomegranate Juice", "category": "Juice", "type": "Veg", "emoji": "🍷", "time": "15 min", "servings": 2,
    "ingredients": ["pomegranate", "sugar", "black salt", "water"],
    "steps": ["Extract seeds from the pomegranate.", "Pulse seeds in a blender briefly (do not crush the bitter white seeds).", "Strain the juice through a fine sieve.", "Add a pinch of black salt and sugar, mix well, and serve."] ,
    "image": "https://tse1.mm.bing.net/th?q=Pomegranate%20Juice%20photography&w=400&h=300&c=7&rs=1"
  },
  {
    "id": 99, "name": "Pineapple Juice", "category": "Juice", "type": "Veg", "emoji": "🍍", "time": "10 min", "servings": 2,
    "ingredients": ["pineapple", "sugar", "black salt", "water"],
    "steps": ["Peel and core the pineapple, then cut into chunks.", "Blend with water and sugar until smooth.", "Strain to remove fibrous pulp.", "Add black salt, stir, and serve chilled."] ,
    "image": "https://tse1.mm.bing.net/th?q=Pineapple%20Juice%20photography&w=400&h=300&c=7&rs=1"
  }
];


// ===== STATE =====
let userIngredients = [];
let currentCategoryFilter = 'All';


// ===== DOM ELEMENTS =====
const input = document.getElementById('ingredientInput');
const addBtn = document.getElementById('addBtn');
const listEl = document.getElementById('ingredientsList');
const gridEl = document.getElementById('recipesGrid');
const countEl = document.getElementById('matchCount');
const modal = document.getElementById('recipeModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.getElementById('closeModalBtn');
const categoryChips = document.querySelectorAll('.category-chip');


// ===== INITIALIZE =====
window.onload = () => {
  renderRecipes(); // Show all recipes initially
};

// ===== EVENT LISTENERS =====
addBtn.addEventListener('click', addIngredient);
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addIngredient();
});
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

categoryChips.forEach(chip => {
  chip.addEventListener('click', () => {
    categoryChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentCategoryFilter = chip.getAttribute('data-category');
    renderRecipes();
  });
});

// ===== CORE FUNCTIONS =====
function addIngredient() {
  const val = input.value.trim().toLowerCase();
  if (val && !userIngredients.includes(val)) {
    userIngredients.push(val);
    input.value = '';
    renderIngredients();
    renderRecipes();
  }
}

function removeIngredient(item) {
  userIngredients = userIngredients.filter(i => i !== item);
  renderIngredients();
  renderRecipes();
}

function renderIngredients() {
  listEl.innerHTML = userIngredients.map(ing => `
    <div class="chip">
      ${ing}
      <button onclick="removeIngredient('${ing}')" aria-label="Remove ${ing}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    </div>
  `).join('');
}

function renderRecipes() {
  // First, filter by category and type
  let filteredRecipes = recipes.filter(r => {
    if (currentCategoryFilter === 'All') return true;
    if (currentCategoryFilter === 'Veg' || currentCategoryFilter === 'NonVeg') {
      return r.type === currentCategoryFilter;
    }
    return r.category === currentCategoryFilter;
  });

  // Calculate match scores
  let matchedRecipes = filteredRecipes.map(recipe => {
    const matchedIngs = recipe.ingredients.filter(rIng =>
      userIngredients.some(uIng => rIng.toLowerCase().includes(uIng) || uIng.includes(rIng.toLowerCase()))
    );

    const matchCount = matchedIngs.length;
    const totalCount = recipe.ingredients.length;
    const matchPercentage = totalCount === 0 ? 0 : matchCount / totalCount;

    const missingIngs = recipe.ingredients.filter(rIng =>
      !userIngredients.some(uIng => rIng.toLowerCase().includes(uIng) || uIng.includes(rIng.toLowerCase()))
    );

    return { ...recipe, matchCount, totalCount, matchPercentage, missingIngs, matchedIngs };
  });

  // Filter out recipes with 0 matches if the user has ingredients
  if (userIngredients.length > 0) {
    matchedRecipes = matchedRecipes.filter(r => r.matchCount > 0);
  }

  // Sort by highest match percentage first, then by match count
  matchedRecipes.sort((a, b) => {
    if (b.matchPercentage !== a.matchPercentage) return b.matchPercentage - a.matchPercentage;
    return b.matchCount - a.matchCount;
  });

  // Update UI
  countEl.textContent = `(${matchedRecipes.length})`;

  if (matchedRecipes.length === 0) {
    gridEl.innerHTML = `
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        <h3>No matching recipes found</h3>
        <p>Try adding more ingredients or change the category filter!</p>
      </div>
    `;
    return;
  }

  gridEl.innerHTML = matchedRecipes.map(r => {
    let badgeClass = '';
    let badgeText = '';

    if (userIngredients.length === 0) {
      badgeClass = 'low';
      badgeText = `${r.type} • ${r.category}`;
    } else if (r.matchPercentage === 1) {
      badgeClass = '';
      badgeText = '100% Match';
    } else if (r.matchPercentage >= 0.5) {
      badgeClass = '';
      badgeText = `${r.matchCount}/${r.totalCount} Ingredients`;
    } else {
      badgeClass = 'low';
      badgeText = `Missing ${r.missingIngs.length}`;
    }

    return `
      <div class="recipe-card" onclick="openModal(${r.id})">
        <div class="match-badge ${badgeClass}">${badgeText}</div>
        <div class="recipe-image"><img src="${r.image}" alt="${r.name}" loading="lazy"></div>
        <h3 class="recipe-title">${r.name}</h3>
        <div class="recipe-meta">
          <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${r.time}</span>
          <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> ${r.servings}</span>
        </div>
        ${userIngredients.length > 0 && r.missingIngs.length > 0 ? `
          <div class="recipe-missing">
            <span class="missing-label">Missing:</span>
            ${r.missingIngs.slice(0, 3).join(', ')}${r.missingIngs.length > 3 ? '...' : ''}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

// ===== MODAL =====
function openModal(id) {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;

  const ingredientsHtml = recipe.ingredients.map(ing => {
    const hasIt = userIngredients.some(uIng => ing.toLowerCase().includes(uIng) || uIng.includes(ing.toLowerCase()));
    return `
      <li>
        <span class="ing-status ${hasIt ? 'have' : ''}"></span>
        ${ing}
      </li>
    `;
  }).join('');

  modalBody.innerHTML = `
    <div class="modal-header">
      <div class="modal-image"><img src="${recipe.image}" alt="${recipe.name}" loading="lazy"></div>
      <h2 class="modal-title">${recipe.name}</h2>
      <div class="recipe-meta" style="justify-content: center;">
        <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${recipe.time}</span>
        <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> ${recipe.servings} servings</span>
        <span style="color: ${recipe.type === 'Veg' ? '#10b981' : '#ef4444'}; font-weight: 500;">
          ${recipe.type === 'Veg' ? '🥬' : '🍗'} ${recipe.type} • ${recipe.category}
        </span>
      </div>
    </div>
    
    <div class="modal-section">
      <h3>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
        Ingredients
      </h3>
      <ul class="modal-list">
        ${ingredientsHtml}
      </ul>
      <div style="margin-top: 12px; font-size: 0.8rem; color: #94a3b8; display: flex; gap: 12px;">
        <span style="display:flex;align-items:center;gap:4px;"><span class="ing-status have" style="margin:0"></span> You have</span>
        <span style="display:flex;align-items:center;gap:4px;"><span class="ing-status" style="margin:0"></span> Missing</span>
      </div>
    </div>
    
    <div class="modal-section">
      <h3>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
        Instructions
      </h3>
      <ul class="modal-list steps">
        ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
      </ul>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}