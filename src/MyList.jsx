

const MyList = ({mealPlans , addMeal, deleteDay, selectedDayId, setSelectedDayId}) => {
    return <div>
    <div>
        <h1>Weekle Meal Plan Ideas</h1>
        <button className="button-add" onClick={addMeal}> Add</button>
    </div>
    <div>
        {mealPlans.map(({id, title, mealForADay}) => (
            <div 
            key={id} 
            className = {`meal ${id === selectedDayId ? "selected" : "default" }` } /*фоновый цвет динамично меняется при нажатии onClick*/
            onClick = {() => setSelectedDayId(id)}>   
                
                <p className="field"> {title}</p>
                
                <p className="field">{mealForADay.substring(0,60)}</p>
                 <button className="button-delete" onClick = {() => deleteDay(id)}> Delete</button>
            </div>

        ))}
    </div>
    </div>
}
export default MyList;