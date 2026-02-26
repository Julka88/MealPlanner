const MyMealsAndingredients = ({selectedDayId, updateDay}) => {
    
    const editMyMeal = (myInput, value) => {
        updateDay({
            ...selectedDayId,
            [myInput]: value 
        })
    }
    
    if (!selectedDayId) return <p> Plan your week ahead of time!</p> /*Если у нас не selectedDay тогда покажи нам Plan your week ahead of time! но если был клик на заметку покажи нам   */
    
    return  <div className="whole-plan">
        
            
            <input 
            type="text"
            className="myInput"
            placeholder="Today is..."
            id="title"
            value={selectedDayId.title}
            onChange={(e) => editMyMeal("title", e.target.value)}/>

        <textarea placeholder = "Write your meal plan here"
        id=" mealForADay"
        value={selectedDayId.mealForADay}
        onChange={(e) => editMyMeal("mealForADay",e.target.value)}/>

        <textarea placeholder = "List of ingredients"
         id=" mealForADay"
        value={selectedDayId.ingredients}
        onChange={(e) => editMyMeal("ingredients",e.target.value)}/> 


        </div>
        
   
   
}
export default MyMealsAndingredients;