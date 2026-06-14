// ===============================
// Meal Database
// ===============================

const bulkingBreakfast = [
    "🥣 Oats + Banana + Peanut Butter",
    "🥚 4 Eggs + Brown Bread",
    "🥛 Milk + Oats + Honey",
    "🍌 Banana Shake + Dry Fruits",
    "🥞 Protein Pancakes",
    "🍳 Omelette + Toast",
    "🥜 Peanut Butter Sandwich",
    "🥛 Protein Shake + Banana",
    "🍞 Whole Wheat Bread + Eggs",
    "🥣 Muesli + Milk",
    "🍌 Banana + Almonds",
    "🥚 Scrambled Eggs + Toast",
    "🥛 Chocolate Milk + Oats",
    "🥜 Peanut Butter + Banana Wrap",
    "🍓 Fruit Bowl + Yogurt",
    "🥭 Mango Shake",
    "🍞 French Toast",
    "🥚 Egg Bhurji + Chapati",
    "🥣 Cornflakes + Milk",
    "🍌 Banana Oat Smoothie",
    "🥜 Mixed Nuts + Milk",
    "🍳 Cheese Omelette",
    "🥞 Banana Pancakes",
    "🥛 High Protein Smoothie",
    "🍠 Sweet Potato + Eggs"
];

const bulkingLunch = [
    "🍗 Chicken Breast + Rice",
    "🍖 Mutton + Chapati",
    "🍛 Rice + Dal + Paneer",
    "🍗 Chicken Biryani",
    "🐟 Fish + Brown Rice",
    "🍗 Grilled Chicken + Sweet Potato",
    "🥩 Paneer Butter Masala + Rice",
    "🍖 Beef Steak + Rice",
    "🐟 Tuna Rice Bowl",
    "🍛 Rajma Rice",
    "🥩 Paneer + Chapati",
    "🍗 Chicken Curry + Rice",
    "🍖 Mutton Curry + Chapati",
    "🍝 Chicken Pasta",
    "🌯 Chicken Wrap",
    "🥙 Paneer Wrap",
    "🍚 Egg Fried Rice",
    "🐟 Fish Curry + Rice",
    "🍛 Chole Rice",
    "🥔 Potato + Chicken Bowl",
    "🍗 Tandoori Chicken + Rice",
    "🥩 Soya Chunks + Rice",
    "🍛 Dal Khichdi + Paneer",
    "🍗 Chicken Pulao",
    "🥚 Egg Curry + Rice"
];

const bulkingDinner = [
    "🥩 Paneer + Chapati",
    "🍗 Chicken + Vegetables",
    "🐟 Fish Curry + Rice",
    "🍳 Omelette + Salad",
    "🍝 Chicken Pasta",
    "🍗 Grilled Chicken + Rice",
    "🥩 Paneer Bhurji + Chapati",
    "🐟 Salmon + Vegetables",
    "🍖 Mutton Curry + Rice",
    "🥚 Egg Curry + Chapati",
    "🍛 Dal + Rice + Paneer",
    "🌯 Chicken Wrap",
    "🍗 Chicken Stir Fry",
    "🥩 Soya Chunks + Rice",
    "🐟 Tuna Salad",
    "🍛 Chickpea Curry + Rice",
    "🥔 Sweet Potato + Chicken",
    "🍳 Scrambled Eggs + Toast",
    "🥗 Paneer Salad",
    "🍖 Beef + Vegetables",
    "🐟 Fish Fillet + Rice",
    "🍗 Chicken Tikka + Chapati",
    "🥚 Boiled Eggs + Rice",
    "🍝 White Sauce Pasta + Chicken",
    "🥩 Cottage Cheese + Vegetables"
];

const weightLossBreakfast = [
    "🥚 Boiled Eggs + Apple",
    "🍏 Green Apple + Oats",
    "🥣 Oats + Chia Seeds",
    "🍊 Orange + Almonds",
    "🥛 Low Fat Milk + Oats",
    "🍓 Fruit Bowl",
    "🥒 Cucumber Salad",
    "🍎 Apple + Peanut Butter",
    "🥚 Egg Whites + Toast",
    "🥣 Oatmeal + Berries",
    "🍌 Banana + Green Tea",
    "🥛 Greek Yogurt",
    "🍊 Orange + Walnuts",
    "🥝 Kiwi + Yogurt",
    "🍎 Apple + Almonds",
    "🥚 Scrambled Egg Whites",
    "🍉 Watermelon Bowl",
    "🥣 Muesli + Low Fat Milk",
    "🍍 Pineapple Bowl",
    "🥜 Mixed Nuts (Small Portion)",
    "🥭 Papaya Bowl",
    "🥒 Cucumber + Carrot Sticks",
    "🍅 Tomato Sandwich",
    "🥬 Spinach Smoothie",
    "🍓 Strawberry Smoothie"
];

const weightLossLunch = [
    "🥗 Brown Rice + Salad",
    "🍗 Grilled Chicken + Veggies",
    "🐟 Fish + Salad",
    "🥒 Cucumber + Paneer",
    "🥦 Broccoli + Paneer",
    "🥗 Quinoa Salad",
    "🍗 Chicken Caesar Salad",
    "🐟 Grilled Fish + Vegetables",
    "🥬 Spinach Salad",
    "🍛 Dal + Vegetables",
    "🥒 Cucumber Salad Bowl",
    "🍗 Chicken Soup",
    "🥩 Paneer Salad",
    "🥗 Mixed Green Salad",
    "🍅 Tomato Soup + Salad",
    "🥦 Broccoli Soup",
    "🐟 Tuna Salad",
    "🍛 Moong Dal Khichdi",
    "🥬 Lettuce Wraps",
    "🍗 Chicken Lettuce Bowl",
    "🥗 Chickpea Salad",
    "🥒 Veggie Bowl",
    "🐟 Fish Curry + Vegetables",
    "🥦 Steamed Vegetables",
    "🍗 Grilled Chicken Breast"
];

const weightLossDinner = [
    "🍲 Vegetable Soup",
    "🥗 Salad Bowl",
    "🐟 Grilled Fish",
    "🥚 Egg Whites",
    "🥬 Green Salad",
    "🍅 Tomato Soup",
    "🥦 Broccoli Soup",
    "🍗 Grilled Chicken",
    "🐟 Tuna Salad",
    "🥗 Cucumber Salad",
    "🥒 Veggie Soup",
    "🍲 Lentil Soup",
    "🥩 Paneer Salad",
    "🥬 Spinach Soup",
    "🍅 Mixed Vegetable Soup",
    "🍗 Chicken Salad",
    "🥦 Steamed Broccoli",
    "🐟 Fish + Vegetables",
    "🥚 Boiled Eggs",
    "🥗 Greek Salad",
    "🥒 Cucumber Bowl",
    "🍲 Mushroom Soup",
    "🥬 Lettuce Salad",
    "🍅 Tomato Cucumber Salad",
    "🥦 Vegetable Stir Fry"
];

const maintenanceBreakfast = [
    "🥣 Oats + Milk",
    "🍞 Bread + Peanut Butter",
    "🥚 Eggs + Toast",
    "🍌 Banana Shake",
    "🍓 Fruit Bowl",
    "🥛 Milk + Cornflakes",
    "🍎 Apple + Almonds",
    "🥚 Omelette + Brown Bread",
    "🥣 Muesli + Milk",
    "🍌 Banana + Yogurt",
    "🥜 Mixed Nuts + Milk",
    "🍓 Strawberry Smoothie",
    "🥭 Mango Shake",
    "🍞 French Toast",
    "🥚 Scrambled Eggs",
    "🥛 Protein Smoothie",
    "🍊 Orange + Oats",
    "🥣 Chia Pudding",
    "🍉 Watermelon Bowl",
    "🥝 Kiwi + Yogurt",
    "🍍 Pineapple Bowl",
    "🥞 Pancakes + Honey",
    "🍎 Apple + Peanut Butter",
    "🥛 Low Fat Milk + Oats",
    "🥚 Egg Bhurji + Chapati"
];

const maintenanceLunch = [
    "🍛 Rice + Dal",
    "🥩 Paneer + Chapati",
    "🍗 Chicken + Rice",
    "🐟 Fish + Vegetables",
    "🌯 Veg Wrap",
    "🍛 Rajma Rice",
    "🥗 Paneer Salad",
    "🍗 Grilled Chicken + Rice",
    "🐟 Fish Curry + Rice",
    "🍛 Chole Rice",
    "🥩 Soya Chunks + Rice",
    "🍗 Chicken Wrap",
    "🥙 Paneer Wrap",
    "🍚 Egg Fried Rice",
    "🍛 Dal Khichdi",
    "🥗 Mixed Veg Salad",
    "🍗 Tandoori Chicken + Rice",
    "🐟 Tuna Rice Bowl",
    "🥩 Paneer Butter Masala + Chapati",
    "🍛 Veg Pulao",
    "🥚 Egg Curry + Rice",
    "🍗 Chicken Curry + Chapati",
    "🐟 Grilled Fish + Vegetables",
    "🥗 Chickpea Salad",
    "🌯 Vegetable Roll"
];

const maintenanceDinner = [
    "🥗 Chapati + Paneer",
    "🍛 Dal + Rice",
    "🍗 Chicken + Salad",
    "🐟 Fish Curry",
    "🍲 Soup",
    "🥩 Paneer Bhurji + Chapati",
    "🍗 Grilled Chicken + Vegetables",
    "🐟 Fish + Rice",
    "🥚 Omelette + Salad",
    "🍲 Lentil Soup",
    "🥗 Green Salad",
    "🥩 Cottage Cheese + Vegetables",
    "🍛 Khichdi",
    "🍗 Chicken Stir Fry",
    "🐟 Tuna Salad",
    "🥚 Boiled Eggs + Salad",
    "🥗 Greek Salad",
    "🍛 Veg Pulao",
    "🥩 Paneer Tikka",
    "🍗 Chicken Tikka",
    "🐟 Steamed Fish",
    "🍲 Tomato Soup",
    "🥦 Broccoli + Paneer",
    "🥒 Cucumber Salad",
    "🍛 Dal + Chapati"
];


// Random Meal Function


function getRandomMeal(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}


// Main Function

function generatePlan() {

    let age = Number(document.getElementById("age").value);
    let weight = Number(document.getElementById("weight").value);
    let height = Number(document.getElementById("height").value);
    let gender = document.getElementById("gender").value;
    let activity = Number(document.getElementById("activity").value);
    let goal = document.getElementById("goal").value;

    // Validation

    if (!age || !weight || !height || !gender || !activity || !goal) {
        alert("Please fill all fields");
        return;
    }

    if (
        age < 15 || age > 80 ||
        weight < 35 || weight > 250 ||
        height < 120 || height > 230
    ) {
        alert("Please enter realistic details");
        return;
    }

    if (
        age < 15 || age > 100 ||
        weight < 30 || weight > 300 ||
        height < 100 || height > 250 ||
        !gender ||
        !activity ||
        !goal
    ) {
        alert("Please enter valid details");
        return;
    }

    // BMI

    let bmi = weight / ((height / 100) ** 2);

    let bmiStatus = "";

    if (bmi < 18.5) {
        bmiStatus = "Underweight";
    } else if (bmi < 25) {
        bmiStatus = "Normal";
    } else if (bmi < 30) {
        bmiStatus = "Overweight";
    } else {
        bmiStatus = "Obese";
    }


    let ageGroup = "";
    let ageAdvice = "";

    if (age >= 15 && age <= 20) {

    ageGroup = "Teenager";

    ageAdvice = `
     Focus on muscle growth and overall development.<br>
     Consume high-protein meals and healthy carbs.<br>
     Sleep at least 8-9 hours daily.<br>
     Avoid junk food and sugary drinks.<br>
     Learn proper workout form before lifting heavy weights.
    `;

}
else if (age >= 21 && age <= 35) {

    ageGroup = "Young Adult";

    ageAdvice = `
     Best age for muscle building and fat loss.<br>
     Follow progressive overload training.<br>
     Consume sufficient protein and calories.<br>
     Stay hydrated throughout the day.<br>
     Maintain consistency in workouts and recovery.
    `;

}
else if (age >= 36 && age <= 50) {

    ageGroup = "Adult";

    ageAdvice = `
     Focus on maintaining muscle mass and strength.<br>
     Include mobility and flexibility exercises.<br>
     Prioritize joint health and recovery.<br>
     Reduce processed food intake.<br>
     Maintain a balanced diet with adequate protein.
    `;

}
else {

    ageGroup = "Senior Adult";

    ageAdvice = `
     Focus on healthy aging and mobility.<br>
     Perform light strength training regularly.<br>
     Include walking and stretching exercises.<br>
     Consume calcium and protein-rich foods.<br>
     Prioritize heart health and hydration.
    `;

}


    // BMR

    let bmr;

    if (gender === "male") {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // TDEE

    let calories = bmr * activity;

    if (goal === "bulking") {
        calories += 500;
    } else if (goal === "weightloss") {
        calories -= 500;
    }

    // Nutrition

    let protein;

    if (age <= 20) {
        protein = Math.round(weight * 2.2);
    }
    else if (age <= 35) {
        protein = Math.round(weight * 2);
    }
    else if (age <= 50) {
        protein = Math.round(weight * 1.8);
    }
    else {
        protein = Math.round(weight * 1.5);
    }



    let carbs;

    if (age <= 20) {
        carbs = Math.round(weight * 5);
    }
    else if (age <= 35) {
        carbs = Math.round(weight * 4);
    }
    else if (age <= 50) {
        carbs = Math.round(weight * 3.5);
    }
    else {
        carbs = Math.round(weight * 3);
    }


    let fats;

    if (age <= 20) {
        fats = Math.round(weight * 1);
    }
    else if (age <= 35) {
        fats = Math.round(weight * 0.8);
    }
    else if (age <= 50) {
        fats = Math.round(weight * 0.7);
    }
    else {
        fats = Math.round(weight * 0.6);
    }



    let water;

    if (age <= 20) {
        water = Math.round(weight * 40);
    }
    else if (age <= 35) {
        water = Math.round(weight * 35);
    }
    else if (age <= 50) {
        water = Math.round(weight * 33);
    }
    else {
        water = Math.round(weight * 30);
    }



    

    // Meal Plan

    let breakfast, lunch, dinner;

    if (goal === "bulking") {
        breakfast = getRandomMeal(bulkingBreakfast);
        lunch = getRandomMeal(bulkingLunch);
        dinner = getRandomMeal(bulkingDinner);
    }
    else if (goal === "weightloss") {
        breakfast = getRandomMeal(weightLossBreakfast);
        lunch = getRandomMeal(weightLossLunch);
        dinner = getRandomMeal(weightLossDinner);
    }
    else {
        breakfast = getRandomMeal(maintenanceBreakfast);
        lunch = getRandomMeal(maintenanceLunch);
        dinner = getRandomMeal(maintenanceDinner);
    }



    let workout = "";

    const gymQuotes = [
        "💪 No Pain No Gain",
        "🔥 Stay Consistent",
        "🚀 Train Insane or Remain the Same",
        "🏆 Discipline Beats Motivation",
        "⚡ Success Starts with Self-Control",
        "💯 Push Yourself Because No One Else Will",
        "🔥 One More Rep",
        "💪 Stronger Every Day"
    ];

    let quote = gymQuotes[Math.floor(Math.random() * gymQuotes.length)];

    if (goal === "bulking") {
        workout = `
    
    🏋️ Monday - Chest & Triceps

    <br>• Bench Press
    <br>• Incline Dumbbell Press
    <br>• Decline Bench Press
    <br>• Chest Fly
    <br>• Cable Crossover
    <br>• Dips
    <br>• Skull Crushers
    <br>• Rope Pushdown

    <br><br>

    🏋️ Tuesday - Back & Biceps

    <br>• Lat Pulldown
    <br>• Pull Ups
    <br>• Barbell Bent Over Row
    <br>• Seated Cable Row
    <br>• T-Bar Row
    <br>• Deadlift
    <br>• Barbell Curl
    <br>• Hammer Curl

    <br><br>

    🏋️ Wednesday - Legs

    <br>• Barbell Squat
    <br>• Leg Press
    <br>• Walking Lunges
    <br>• Bulgarian Split Squat
    <br>• Leg Extension
    <br>• Hamstring Curl
    <br>• Calf Raises
    <br>• Romanian Deadlift

    <br><br>

    🏋️ Thursday - Shoulders

    <br>• Overhead Press
    <br>• Dumbbell Shoulder Press
    <br>• Arnold Press
    <br>• Lateral Raise
    <br>• Front Raise
    <br>• Rear Delt Fly
    <br>• Face Pulls
    <br>• Shrugs

    <br><br>

    🏋️ Friday - Arms

    <br>• Barbell Curl
    <br>• Hammer Curl
    <br>• Preacher Curl
    <br>• Concentration Curl
    <br>• Skull Crushers
    <br>• Rope Pushdown
    <br>• Overhead Tricep Extension
    <br>• Close Grip Bench Press

    <br><br>

    🏋️ Saturday - Full Body

    <br>• Deadlift
    <br>• Pull Ups
    <br>• Bench Press
    <br>• Squats
    <br>• Overhead Press
    <br>• Barbell Row
    <br>• Lunges
    <br>• Farmer Walk

    <br><br>

    😴 Sunday - Rest Day & Recovery

    <br>• Stretching
    <br>• Mobility Work
    <br>• Foam Rolling
    `;
    }
    else if (goal === "weightloss") {
        workout = `

    🏃 Monday - Cardio Day

    <br>• Running 30 Min
    <br>• Jump Rope 10 Min
    <br>• High Knees
    <br>• Jumping Jacks
    <br>• Mountain Climbers
    <br>• Plank 60 Sec

    <br><br>

    🚴 Tuesday - Fat Burn

    <br>• Cycling 45 Min
    <br>• Burpees
    <br>• Jump Squats
    <br>• Walking Lunges
    <br>• Russian Twists
    <br>• Bicycle Crunches

    <br><br>

    🤸 Wednesday - HIIT Workout

    <br>• Burpees
    <br>• Jump Squats
    <br>• Mountain Climbers
    <br>• High Knees
    <br>• Push Ups
    <br>• Plank

    <br><br>

    🏃 Thursday - Core & Cardio

    <br>• Jogging 30 Min
    <br>• Sit Ups
    <br>• Leg Raises
    <br>• Flutter Kicks
    <br>• Plank
    <br>• Side Plank

    <br><br>

    🔥 Friday - Full Body Cardio

    <br>• Jumping Jacks
    <br>• Burpees
    <br>• Squats
    <br>• Push Ups
    <br>• Mountain Climbers
    <br>• Jump Rope

    <br><br>

    🚴 Saturday - Active Recovery

    <br>• Cycling 30 Min
    <br>• Brisk Walking
    <br>• Stretching
    <br>• Mobility Exercises
    <br>• Light Jogging

    <br><br>

    😴 Sunday - Rest Day

    <br>• Light Walking
    <br>• Stretching
    <br>• Recovery
    `;
    }
    else {
        workout = `

    💪 Monday - Upper Body

    <br>• Bench Press
    <br>• Incline Dumbbell Press
    <br>• Lat Pulldown
    <br>• Seated Cable Row
    <br>• Dumbbell Shoulder Press
    <br>• Lateral Raise

    <br><br>

    🦵 Tuesday - Lower Body

    <br>• Barbell Squats
    <br>• Leg Press
    <br>• Walking Lunges
    <br>• Leg Extension
    <br>• Hamstring Curl
    <br>• Calf Raises

    <br><br>

    🏃 Wednesday - Cardio & Core

    <br>• Running 20 Min
    <br>• Cycling 15 Min
    <br>• Plank
    <br>• Russian Twists
    <br>• Leg Raises
    <br>• Mountain Climbers

    <br><br>

    🔥 Thursday - Push Day

    <br>• Bench Press
    <br>• Incline Dumbbell Press
    <br>• Chest Fly
    <br>• Tricep Pushdown
    <br>• Overhead Tricep Extension
    <br>• Push Ups

    <br><br>

    💪 Friday - Pull Day

    <br>• Lat Pulldown
    <br>• Barbell Row
    <br>• Pull Ups
    <br>• Seated Cable Row
    <br>• Barbell Curl
    <br>• Hammer Curl

    <br><br>

    🦵 Saturday - Legs & Mobility

    <br>• Squats
    <br>• Romanian Deadlift
    <br>• Leg Extension
    <br>• Hamstring Curl
    <br>• Calf Raises
    <br>• Stretching

    <br><br>

    😴 Sunday - Recovery Day

    <br>• Light Walking
    <br>• Stretching
    <br>• Mobility Exercises
    <br>• Foam Rolling
    `;
    }



    function generateWeeklyPlan(goal) {

        let plan = "";

        const days = [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
        ];

        for (let day of days) {

            let dayBreakfast, dayLunch, dayDinner;

            if (goal === "bulking") {
                dayBreakfast = getRandomMeal(bulkingBreakfast);
                dayLunch = getRandomMeal(bulkingLunch);
                dayDinner = getRandomMeal(bulkingDinner);
            }
            else if (goal === "weightloss") {
                dayBreakfast = getRandomMeal(weightLossBreakfast);
                dayLunch = getRandomMeal(weightLossLunch);
                dayDinner = getRandomMeal(weightLossDinner);
            }
            else {
                dayBreakfast = getRandomMeal(maintenanceBreakfast);
                dayLunch = getRandomMeal(maintenanceLunch);
                dayDinner = getRandomMeal(maintenanceDinner);
            }

            plan += `
        <div class="day-card">
            <h3>${day}</h3>
            <p><strong>🍳 Breakfast:</strong> ${dayBreakfast}</p>
            <p><strong>🍛 Lunch:</strong> ${dayLunch}</p>
            <p><strong>🌙 Dinner:</strong> ${dayDinner}</p>
        </div>
        `;
        }

        return plan;
    }

    let weeklyPlan = generateWeeklyPlan(goal);


    // Display Result

    document.getElementById("result").innerHTML = `

    <div class="result-card">

      <h2>Your Fitness Report</h2>

      <p><strong>BMI:</strong> ${bmi.toFixed(1)}</p>
      <p>
<strong>Status:</strong>
<span class="bmi-status">${bmiStatus}</span>
</p>
      <p class="goal-badge">${goal.toUpperCase()}</p>
      <p><strong>Age Group:</strong> ${ageGroup}</p>
      <p><strong>Age Based Recommendation:</strong> ${ageAdvice}</p>

      <hr>

      <p><strong>Daily Calories:</strong> ${Math.round(calories)} kcal</p>
      <p><strong>Protein:</strong> ${protein} g/day</p>
      <p><strong>Carbs:</strong> ${carbs} g/day</p>
      <p><strong>Fats:</strong> ${fats} g/day</p>
      <p><strong>Water Intake:</strong> ${water} ml/day</p>

      

<div class="progress-section">

    <h4> Protein</h4>
    <div class="progress">
        <div class="progress-fill" style="width:${Math.min(protein, 200) / 2}%"></div>
    </div>

    <h4> Carbs</h4>
    <div class="progress">
        <div class="progress-fill" style="width:${Math.min(carbs, 400) / 4}%"></div>
    </div>

    <h4> Fats</h4>
    <div class="progress">
        <div class="progress-fill" style="width:${Math.min(fats, 100)}%"></div>
    </div>

</div>

<hr>



      <h3> Breakfast</h3>
      <p>${breakfast}</p>

      <h3> Lunch</h3>
      <p>${lunch}</p>

     <h3> Dinner</h3>
<p>${dinner}</p>

<hr>

<h2> Weekly Diet Plan</h2>

${weeklyPlan}

<hr>
</div>



<div class="workout-card">
    <h2>🏋️ Weekly Workout Plan</h2>
    <div>${workout}</div>
</div>

<div class="quote-card">
    
    <p>${quote}</p>
</div>

 `;
}