import { useEffect, useState } from "react";
import "./App.css";
import MyList from "./MyList";
import MyMealsAndingredients from "./MyMealsAndingredients";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [mealPlans, setMealPlans] = useState(
    localStorage.mealPlans ? JSON.parse(localStorage.mealPlans) : [],
  );
  const [selectedDayId, setSelectedDayId] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "mealPlans",
      JSON.stringify(mealPlans),
    ); /* localStorage всегда пишется так и еще в const mealPlans */
  }, [mealPlans]);

  const addMeal = () => {
    const newMeal = {
      title: "Today is...",
      id: uuidv4(),
      mealForADay: "",
      ingredients: "",
    };
    setMealPlans([newMeal, ...mealPlans]);
   
  };

  const deleteDay = (mealId) => {
    setMealPlans(mealPlans.filter(({ id }) => id !== mealId));
  };

  const updateDay = (myUpdatedMeal) => {
    /* должны быть одинаковые id. Hужно для сравнения заметки и формы  */
    const updatedMeals = mealPlans.map((mealPlans) => {
      if (mealPlans.id === myUpdatedMeal.id) {
        return myUpdatedMeal;
      }
      return mealPlans; /*Если id  разные тогда не открывай эту форму а покажи  MealPlan*/
    });
    setMealPlans(
      updatedMeals,
    ); /* Если у нас происходят какие то изменения ты дожнен принимать во внимание */
  };

  const getActiveMeal = () => {
    return mealPlans.find(({ id }) => id === selectedDayId);
  };

  return (
    <div className="App">
      <MyList
        mealPlans={mealPlans}
        addMeal={addMeal}
        deleteDay={deleteDay}
        selectedDayId={selectedDayId}
        setSelectedDayId={setSelectedDayId}
      />

      <MyMealsAndingredients
        selectedDayId={getActiveMeal()}
        updateDay={updateDay}
      />
    </div>
  );
}

export default App;
