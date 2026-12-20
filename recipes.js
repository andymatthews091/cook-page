/*
  Cook page recipe data. This is the ONE file to edit each week.

  To add a new week:
    1. Add any new recipes to the "recipes" list (copy one as a template).
    2. Replace the "week" list with the new week's days.
  Keep this file free of anything personal: no names, phone numbers,
  emails, addresses or links to private files. Recipe text only.

  Step fields:
    name  - short title, says what is being cooked
    text  - the full step, with every amount used in it
    temp  - heat for this step (repeat it every cook step)
    time  - time for this step (one cook time per step)
    done  - how to tell it's done

  serves: how many people the recipe as written feeds (buttons read
  "Feeds 2, 4, 6, 8" from it).
  Servings: wrap every amount that grows with the batch in {braces},
  like {3 lb} sirloin or {2 cans} black beans. The servings button
  multiplies only those. Leave per-batch, per-pan and per-person
  amounts (like "1 tbsp oil per batch" or plate sizes) without braces.
*/
window.COOKBOOK = {
  updated: "2026-12-20",

  /* Each day: date (YYYY-MM-DD), meal, recipe id, and optional prep note.
     Only rated Keeper recipes (4 or 5) go on this page. */
  week: [],

  recipes: [
    {
      id: "paprika-chicken-lunches",
      name: "Paprika chicken lunches with rice and green beans",
      status: "Keeper",
      serves: 2,
      method: "Air fryer and stove",
      batch: "Lunches for {2 adults}, Monday to Wednesday ({6} lunches). {3¼ lb} raw chicken breast.",
      time: "Brine 30 to 60 min. Cook about 45 min across batches. Prep time: missing.",
      ahead: [],
      cues: [
        "Start the brine first. It takes 30 to 60 min.",
        "Start the rice while the chicken brines. It simmers 18 min, then rests 5.",
        "Air fry the green beans right after the last batch of chicken."
      ],
      gear: ["Large bowl or container for the brine", "Pot with lid", "Meat mallet", "Paper towels", "Air fryer", "Instant read thermometer", "Lunch containers"],
      ingredients: ["Boneless skinless chicken breast", "Kosher salt", "Olive oil", "Smoked paprika", "Garlic powder", "Onion powder", "Black pepper", "White rice", "Green beans"],
      plates: [
        { who: "Plate 1, each day", what: "8 oz chicken, 1 cup rice, 1 cup green beans" },
        { who: "Plate 2, each day", what: "5 oz chicken, ¾ cup rice, 1 cup green beans" }
      ],
      notes: "Rated 4 (Dec 20). Don't skip the brine: it's what made it.",
      steps: [
        { name: "Brine the chicken", text: "Stir {½ cup} kosher salt into {8 cups} water in the large bowl. Add {3¼ lb} chicken breast and refrigerate.", temp: "Fridge", time: "30 to 60 min", done: "Brined at least 30 min" },
        { name: "Cook the rice", text: "In the pot, bring {1¾ cups} white rice and {2¾ cups} water to a boil, then cover and cook on low. Rest 5 min off the heat with the lid on.", temp: "High to boil, then low", time: "18 min on low", done: "The water is gone" },
        { name: "Pound and season the chicken", text: "Take the chicken out of the brine and pound it to ¾ inch thick. Pat dry, then coat with {2 tbsp} olive oil, {1 tbsp} smoked paprika, {2 tsp} garlic powder, {1 tsp} onion powder and {1 tsp} black pepper.", temp: "", time: "", done: "All ¾ inch thick and coated" },
        { name: "Preheat the air fryer", text: "Set the air fryer to 380°F.", temp: "380°F", time: "5 min", done: "Air fryer says it's ready" },
        { name: "Air fry the chicken in batches", text: "Lay the chicken in one layer and cook, flipping halfway. Rest each batch 5 min.", temp: "380°F", time: "12 to 16 min per batch", done: "Reads 160°F inside, then rests 5 min" },
        { name: "Air fry the green beans", text: "Toss {2 lb} green beans with {1 tbsp} olive oil and {½ tsp} kosher salt. Air fry, shaking halfway.", temp: "380°F", time: "8 to 10 min", done: "Blistered" },
        { name: "Portion the lunches", text: "Split into containers for Monday to Wednesday: plate 1 gets 8 oz chicken, 1 cup rice and 1 cup green beans; plate 2 gets 5 oz chicken, ¾ cup rice and 1 cup green beans.", temp: "", time: "", done: "Containers packed" }
      ]
    },
    {
      id: "fajita-bowls-chuck",
      name: "Fajita bowls with chuck steak, peppers, onions and black beans",
      status: "Keeper",
      serves: 4,
      method: "Stovetop, cast iron",
      batch: "Feeds {4} for dinner plus leftovers the next day ({8} servings). {4 lb} steak.",
      time: "Marinate at least 30 min ahead. Cook about 45 min. Prep time: missing.",
      ahead: ["Marinate the steak at least 30 min before cooking (step 1)."],
      cues: [
        "Start the rice right after the steak goes in the marinade. It simmers 18 min.",
        "Start the beans when the first batch of steak goes in the skillet.",
        "Cook the peppers and onions after the last batch of steak, in the same skillet."
      ],
      gear: ["Gallon zip bag", "12 inch cast iron skillet", "Medium pot with lid", "Small pot", "Cutting board", "Sharp knife", "Instant read thermometer", "Slotted spoon"],
      ingredients: ["Chuck steak", "Olive oil", "Limes", "Low sodium soy sauce", "Kosher salt", "Chili powder", "Ground cumin", "Bell peppers", "Onions", "White rice", "Canned black beans"],
      plates: [
        { who: "Each adult plate", what: "About 8 oz raw steak (⅛ of the batch), ¼ cup dry rice, ¼ can of beans, ⅛ of the peppers and onions" }
      ],
      notes: "Sear times were written for skirt steak. How the chuck was cut and seared: missing. Scaled amounts and batch times are estimates.",
      steps: [
        { name: "Marinate the steak", text: "Mix {½ cup} olive oil, {¼ cup} fresh lime juice (about {2 limes}), {½ cup} low sodium soy sauce, {1 tsp} kosher salt, {1½ tsp} chili powder and {1½ tsp} ground cumin. Set {3 tbsp} aside in a cup. Cut {4 lb} chuck steak into pieces that fit your skillet, put them in the zip bag with the rest of the marinade, and refrigerate.", temp: "Fridge", time: "At least 30 min", done: "Steak is coated and chilled at least 30 min" },
        { name: "Cook the rice", text: "In the medium pot, bring {2 cups} white rice and {4 cups} water to a boil on high, then cover and simmer on low.", temp: "High to boil, then low", time: "18 min on low", done: "The water is gone" },
        { name: "Slice the vegetables", text: "Cut {3 bell peppers} into ½ inch strips and {2 onions} into ¼ inch slices.", temp: "", time: "", done: "All sliced" },
        { name: "Sear the steak in batches", text: "Heat the cast iron with 1 tbsp oil until it shimmers, about 3 min. Lift the steak out, shake off the marinade and lay in 2 or 3 pieces without crowding. Sear 2 to 3 min per side. Move to the cutting board and repeat with 1 tbsp oil per batch, 3 or 4 batches.", temp: "Medium high", time: "2 to 3 min per side (times written for skirt steak)", done: "Dark crust, thickest part reads 130°F for medium rare (145°F is the USDA safe temp)" },
        { name: "Warm the beans", text: "While the steak sears, warm {2 cans} black beans with their liquid in the small pot, stirring now and then. Drain with a slotted spoon when serving.", temp: "Medium low", time: "8 to 10 min", done: "Steaming" },
        { name: "Cook the peppers and onions", text: "Without cleaning the skillet, add {2 tbsp} oil and the peppers and onions. Stir often.", temp: "Medium high", time: "8 to 10 min", done: "Slightly softened with browned edges" },
        { name: "Slice the steak and finish", text: "Slice the steak against the grain into ¼ inch strips. Add it back to the skillet with the {3 tbsp} reserved marinade and toss. Serve over the rice with the beans.", temp: "Medium high", time: "1 min", done: "It sizzles and steams" }
      ]
    },

    {
      id: "greek-chicken-sheet-pan",
      name: "Greek chicken thigh sheet pan with potatoes, zucchini and green beans",
      status: "Keeper",
      serves: 4,
      method: "Oven",
      batch: "Feeds {4} for dinner plus leftovers the next day ({8} servings). {4 lb} raw chicken thighs on 2 pans.",
      time: "Cook about 1 hr. Prep time: missing.",
      ahead: ["Thaw the thighs in the fridge 2 days ahead if frozen."],
      cues: [
        "Make the dressing and prep the vegetables while the potatoes get their 15 min head start.",
        "When the chicken has about 15 min left, swap the pans and add the green beans."
      ],
      gear: ["2 large rimmed sheet pans (a third pan if they're full)", "Bowl and whisk", "Cutting board", "Instant read thermometer"],
      ingredients: ["Boneless skinless chicken thighs", "Baby potatoes", "Zucchini", "Green beans", "Lemons", "Dried oregano", "Garlic", "Kosher salt", "Black pepper", "Olive oil"],
      plates: [
        { who: "Each adult plate", what: "About 8 oz raw chicken (⅛ of the batch), about 4 oz potatoes, ¼ zucchini, about 3 oz green beans" }
      ],
      notes: "Scaled amounts, the oil cut, the potato head start and roasting the green beans on the full pans are estimates.",
      steps: [
        { name: "Preheat the oven", text: "Heat the oven to 425°F with racks in the upper and lower middle.", temp: "425°F", time: "About 15 min", done: "Oven says it's at 425°F" },
        { name: "Roast the potatoes (head start)", text: "Halve {2 lb} baby potatoes, toss with {2 tbsp} olive oil and {½ tsp} kosher salt, and split between the 2 pans. Roast.", temp: "425°F", time: "15 min", done: "Cut sides start to brown" },
        { name: "Make the dressing", text: "While the potatoes roast, whisk {½ cup} fresh lemon juice (about {3 lemons}), {2 tsp} dried oregano, {4 cloves} minced garlic, {1½ tsp} kosher salt and {1 tsp} black pepper, then slowly whisk in {¾ cup} olive oil.", temp: "", time: "", done: "Dressing is smooth" },
        { name: "Prep the chicken and vegetables", text: "Cut {2 zucchini} into ½ inch half moons. Trim the large pieces of fat off {4 lb} thighs. Snap the stem ends off {1.5 lb} green beans and toss them in a bowl with {1 tbsp} olive oil and {½ tsp} kosher salt.", temp: "", time: "", done: "Everything cut and trimmed" },
        { name: "Build the pans", text: "Pull the pans out, add the zucchini to the potatoes, pour {¼ cup} of the dressing over the vegetables and toss. Nestle the thighs in between, not touching, and drizzle the rest of the dressing over the chicken.", temp: "Oven stays at 425°F", time: "", done: "Thighs nestled, not touching" },
        { name: "Roast the chicken and vegetables", text: "Roast. When about 15 min are left, swap the pans between racks and scatter the green beans into the open spots (or on a third pan on the middle rack). If the chicken needs longer, lift the beans out and add 5 min at a time at 425°F.", temp: "425°F", time: "20 to 25 min", done: "Thickest thigh reads at least 165°F (juicy up to 175°F), potatoes fork tender, green beans crisp tender with golden spots" },
        { name: "Rest the chicken", text: "Let the chicken rest before serving.", temp: "Off the heat", time: "5 min", done: "Rested 5 min" }
      ]
    },

    {
      id: "mojo-pork-black-beans",
      name: "Mojo pork tenderloin with Cuban black beans",
      status: "Keeper",
      serves: 4,
      method: "Stove and air fryer",
      batch: "Feeds {4} for dinner plus leftovers the next day ({8} servings). {2 pork tenderloins}, about {2 to 3 lb} raw.",
      time: "Beans about 2.5 hrs (make ahead). Mojo about 30 min the night before, plus overnight marinating. Dinner about 30 min. Prep time: missing.",
      ahead: [
        "Beans: up to 2 days ahead, about 2.5 hrs (steps 1 to 5).",
        "Mojo and marinade: the night before (steps 6 to 8)."
      ],
      cues: [
        "Dinner night: start the rice first, then preheat the air fryer.",
        "Warm the beans while the pork is in the air fryer.",
        "Dress the salad last, right before eating."
      ],
      gear: ["Large pot", "Small skillet", "Small pot", "Medium pot with lid", "Colander", "Gallon zip bag", "Air fryer", "Paper towels", "Cutting board", "Sharp knife", "Instant read thermometer"],
      ingredients: ["Pork tenderloins", "Olive oil", "Garlic", "Ground cumin", "Limes", "Orange", "Water", "Salt", "Black pepper", "Dried oregano", "Dried black beans", "Bay leaf", "Green onions", "Bell pepper", "White rice", "Spring mix"],
      plates: [
        { who: "Each adult plate", what: "About 4 to 6 oz raw pork (⅛ of the batch), ¼ cup dry rice, ⅛ of the beans. Spring mix: missing" }
      ],
      notes: "The air fryer times, the bean scaling and the dried oregano swap are estimates.",
      steps: [
        { name: "Rinse the beans (up to 2 days ahead)", text: "Measure out {2 cups} dried black beans, pick out any small stones, then rinse them in the colander under cold water. No soak needed.", temp: "", time: "", done: "Rinsed and picked over" },
        { name: "Boil the beans", text: "Put the beans, {1 bay leaf}, {½ tsp} dried oregano and {½ tbsp} olive oil in the large pot. Add cold water to cover by about 3 inches. Bring to a boil.", temp: "High", time: "10 to 15 min", done: "Full boil" },
        { name: "Simmer the beans", text: "Simmer uncovered, stirring every 20 min and adding water whenever the beans peek out.", temp: "Medium low", time: "About 2 hrs", done: "A bean is creamy all the way through, no chalky center" },
        { name: "Cook the sofrito for the beans", text: "In the last 20 min of the beans, heat {1½ tbsp} olive oil in the small skillet about 1 min. Add {1½ tsp} ground cumin, {6 green onions}, {4 cloves} garlic and {1 bell pepper}, all finely chopped. Stir often. Season with {1 tsp} salt and {¼ tsp} black pepper.", temp: "Medium", time: "About 10 min", done: "Pepper is soft, green onions golden" },
        { name: "Finish the beans", text: "Stir the sofrito into the beans, stirring now and then. Salt to taste, take out the bay leaf, cool 30 min and refrigerate.", temp: "Low", time: "10 to 15 min", done: "Liquid is slightly thick" },
        { name: "Warm the mojo base (night before)", text: "In the small pot, heat {½ cup} olive oil, {8 cloves} minced garlic and {1 tsp} ground cumin.", temp: "Medium", time: "2 to 3 min", done: "Garlic smells strong and sizzles gently, before it browns" },
        { name: "Boil the mojo", text: "Add {⅓ cup} fresh lime juice (about {3 limes}), {⅓ cup} fresh orange juice (about {1 orange}), {⅓ cup} water, {1½ tsp} salt, {½ tsp} black pepper and {½ tsp} dried oregano. Bring to a boil, then turn off the heat and cool 20 to 30 min to room temperature.", temp: "Medium high", time: "About 2 min to boil", done: "Bubbles across the top" },
        { name: "Marinate the pork", text: "Trim the silver skin off the tenderloins. Put them in the gallon zip bag, pour in the cooled mojo, seal and refrigerate.", temp: "Fridge", time: "Overnight (up to 24 hrs)", done: "Marinated overnight" },
        { name: "Cook the rice", text: "In the medium pot, bring {2 cups} white rice and {4 cups} water to a boil on high, then cover and simmer on low.", temp: "High to boil, then low", time: "18 min on low", done: "The water is gone" },
        { name: "Preheat the air fryer", text: "Set the air fryer to 400°F.", temp: "400°F", time: "3 to 5 min", done: "Air fryer says it's ready" },
        { name: "Dry the pork", text: "Lift the tenderloins out of the bag and pat them dry with paper towels so they brown. Throw out the used marinade. If both don't fit without touching, cook them one at a time.", temp: "", time: "", done: "Surface is dry" },
        { name: "Air fry the pork", text: "Cook, then check the thickest part with the thermometer. If not done, add 2 min at a time at 400°F. Expect 12 to 18 min per batch.", temp: "400°F", time: "12 min, then 2 min at a time", done: "Thickest part reads 145°F" },
        { name: "Reheat the beans", text: "While the pork cooks, warm the beans in the small pot, stirring. Add a splash of water if too thick.", temp: "Medium", time: "8 to 10 min", done: "Steaming all the way through" },
        { name: "Rest and slice the pork", text: "Rest the pork on the cutting board, then slice into ½ inch rounds. Slightly pink in the middle is fine at 145°F.", temp: "Off the heat", time: "5 min rest", done: "Sliced into ½ inch rounds" },
        { name: "Dress the salad", text: "Just before eating, toss tonight's spring mix with 1 tbsp olive oil, the juice of ½ lime and a pinch of salt for every 4 handfuls. Keep the rest undressed for leftovers.", temp: "", time: "", done: "Leaves lightly coated" }
      ]
    },

    {
      id: "lemon-garlic-air-fryer-chicken",
      name: "Lemon garlic air fryer chicken",
      status: "Keeper",
      serves: 2,
      method: "Air fryer",
      batch: "Lunches for {2 adults}, Monday to Wednesday ({6} lunches). {3.5 lb} raw chicken breast.",
      time: "Marinate 30 min to 12 hrs. Cook about 30 min across 2 or 3 batches. Prep time: missing.",
      ahead: ["Marinate at least 30 min, up to 12 hrs (step 2)."],
      cues: [
        "Preheat the air fryer while you take the chicken out of the marinade.",
        "Each batch takes about 10 min. Plan on 2 or 3 batches."
      ],
      gear: ["Cutting board", "Meat mallet", "Bowl and whisk", "Zip bag", "Air fryer", "Instant read thermometer", "Lunch containers"],
      ingredients: ["Boneless skinless chicken breasts", "Olive oil", "Lemons", "Dijon mustard", "Minced garlic", "Red pepper flakes", "Salt", "Black pepper"],
      plates: [
        { who: "Plate 1, each day", what: "8 oz cooked chicken. Rice and broccoli amounts: missing" },
        { who: "Plate 2, each day", what: "5 oz cooked chicken. Rice and broccoli amounts: missing" }
      ],
      notes: "The scaled amounts, salt and pepper are estimates.",
      steps: [
        { name: "Even out the chicken", text: "On the cutting board, lay out {3.5 lb} of breasts and pound any thick ones with the meat mallet to about 1 inch thick so they cook evenly.", temp: "", time: "", done: "All about 1 inch thick" },
        { name: "Marinate the chicken", text: "In the bowl, whisk {½ cup} olive oil, {⅓ cup} fresh lemon juice (about {2 lemons}), {2½ tbsp} Dijon mustard, {2½ tbsp} minced garlic, {½ tsp} red pepper flakes, {2 tsp} salt and {1 tsp} black pepper. Pour it into the zip bag with the chicken and refrigerate.", temp: "Fridge", time: "30 min up to 12 hrs", done: "Marinated at least 30 min" },
        { name: "Preheat the air fryer", text: "Set the air fryer to 400°F.", temp: "400°F", time: "3 to 5 min", done: "Air fryer says it's ready" },
        { name: "Air fry the chicken in batches", text: "Lay the breasts in one layer, none overlapping. Cook, then check the thickest part with the thermometer. If not done, add 2 min at a time at 400°F. Expect 2 or 3 batches.", temp: "400°F", time: "10 min per batch, then 2 min at a time", done: "Thickest part reads 165°F" },
        { name: "Rest and portion the chicken", text: "Let it sit, slice, and split into containers: 8 oz for plate 1 and 5 oz for plate 2, each day. Serve with rice and steamed broccoli.", temp: "Off the heat", time: "2 min rest", done: "Portioned into containers" }
      ]
    },

    {
      id: "beef-and-broccoli",
      name: "Beef and broccoli",
      status: "Keeper",
      serves: 4,
      method: "Stove",
      batch: "Feeds {4} for dinner plus leftovers the next day ({8} servings). {3 lb} raw sirloin.",
      time: "Cook about 30 min. Prep time: missing (add 15 min if you firm the beef in the freezer first).",
      ahead: ["Optional: firm the sirloin in the freezer 15 min so it slices easier."],
      cues: [
        "Start the rice first. It simmers 18 min, about as long as all the searing.",
        "Slice the beef and make the sauce while the rice comes to a boil."
      ],
      gear: ["Medium pot with lid", "Cutting board", "Sharp knife", "Bowl and whisk", "Large skillet or wok", "Tongs", "Plate"],
      ingredients: ["Sirloin", "Broccoli", "Low-sodium soy sauce", "Water", "Minced garlic", "Fresh ginger", "Cornstarch", "Cooking oil", "White rice"],
      plates: [
        { who: "Each adult plate", what: "About 6 oz raw sirloin (⅛ of the batch), about 4 oz broccoli, ¼ cup dry rice" }
      ],
      notes: "The tripled amounts and batch times are estimates. No brown sugar, matching how it was made.",
      steps: [
        { name: "Cook the rice", text: "In the medium pot, bring {2 cups} white rice and {4 cups} water to a boil on high, then cover and simmer on low.", temp: "High to boil, then low", time: "18 min on low", done: "The water is gone" },
        { name: "Slice the beef", text: "On the cutting board with a sharp knife, slice {3 lb} sirloin across the grain into strips about ¼ inch thick and 1½ inches long.", temp: "", time: "", done: "All sliced into thin strips" },
        { name: "Make the sauce", text: "In the bowl, whisk {¾ cup} low-sodium soy sauce, {1 cup} water, {1 tbsp} minced garlic, {1 tbsp} minced fresh ginger and {2 tbsp} cornstarch until no lumps are left. Keep it by the stove.", temp: "", time: "", done: "No lumps left" },
        { name: "Sear the beef in 3 batches", text: "Heat 1 tbsp oil in the skillet or wok until it shimmers, about 2 min. Add one third of the beef in a single layer and stir-fry. Move it to the plate with tongs. Repeat with 1 tbsp oil per batch.", temp: "Medium high", time: "About 2 min per batch", done: "No red left on the outside" },
        { name: "Stir-fry the broccoli in 2 batches", text: "Add 1 tbsp oil and half of {2 lb} broccoli florets, stir to coat, then add 3 tbsp water. Stir-fry, move it to the plate and repeat with the rest.", temp: "Medium high", time: "About 4 min per batch", done: "Bright green and crisp tender" },
        { name: "Finish the beef and broccoli", text: "Return all the beef, broccoli and juices to the skillet. Whisk the sauce again (the cornstarch settles) and pour it in. Stir constantly. Serve over the rice.", temp: "Medium", time: "1 to 2 min", done: "Bubbles, turns glossy and coats the beef" }
      ]
    },

    {
      id: "garlic-pork-tenderloin-potatoes",
      name: "Garlic pork tenderloin with potatoes and green beans",
      status: "Keeper",
      serves: 4,
      method: "Oven",
      batch: "Feeds {4} for dinner plus leftovers the next day ({8} servings). {2 pork tenderloins}, about {3 lb} raw.",
      time: "Cook about 1 hr. Prep time: missing.",
      ahead: [],
      cues: [
        "Season the pork and toss the green beans while the potatoes roast their first 15 min.",
        "Swap the pans between racks at 12 min into the second roast."
      ],
      gear: ["2 rimmed sheet pans", "Foil", "Paper towels", "Large bowl", "Cutting board", "Instant read thermometer"],
      ingredients: ["Pork tenderloins", "Baby potatoes", "Green beans", "Minced garlic", "Olive oil", "Salt", "Black pepper"],
      plates: [
        { who: "Each adult plate", what: "About 6 oz raw pork (⅛ of the batch), about 6 oz potatoes, about 4 oz green beans" }
      ],
      notes: "The doubled amounts and times are estimates.",
      steps: [
        { name: "Preheat the oven", text: "Heat the oven to 425°F with racks in the upper and lower middle. Line the 2 sheet pans with foil.", temp: "425°F", time: "About 15 min", done: "Oven says it's at 425°F" },
        { name: "Roast the potatoes", text: "Halve {3 lb} baby potatoes and split them between the 2 pans. Toss each pan's potatoes with 1 tbsp olive oil, ½ tsp salt and ¼ tsp pepper, cut side down. Roast.", temp: "425°F", time: "15 min", done: "Head start done (they finish later)" },
        { name: "Season the pork", text: "While the potatoes roast, pat the {2 tenderloins} dry with paper towels. Rub each with 1 tbsp olive oil, 1 tbsp minced garlic, 1 tsp salt and ½ tsp pepper.", temp: "", time: "", done: "Both tenderloins rubbed" },
        { name: "Season the green beans", text: "Trim {2 lb} green beans and toss them in the large bowl with {1 tbsp} olive oil, {1 tbsp} minced garlic, {½ tsp} salt and {¼ tsp} pepper.", temp: "", time: "", done: "Beans coated" },
        { name: "Add the pork and beans to the pans", text: "Take the pans out, push the potatoes to the edges, put half the beans down the middle of each pan and one tenderloin on top of each.", temp: "Oven stays at 425°F", time: "", done: "Pork on top of the beans" },
        { name: "Roast the pork, potatoes and beans", text: "Roast, swapping the pans between racks at 12 min.", temp: "425°F", time: "20 to 25 min", done: "Thickest part of the pork reads 145°F and a fork slides easily into the potatoes" },
        { name: "Rest and slice the pork", text: "Move the pork to the cutting board, rest, then slice into ½ inch rounds. Slightly pink in the middle is fine at 145°F.", temp: "Off the heat", time: "5 min rest", done: "Sliced into ½ inch rounds" }
      ]
    }
  ]
};
