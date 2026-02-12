
const MyMeals =({selectedDay, updateDay})=>{
    const editMyMeal= (myInput, value)=>{
        updateDay({
            ...selectedDay,
            [myInput]:value
        })
    }


    if (!selectedDay) return <p>Plan your week ahead of time</p>
    return(
        <div className="whole-plan">
                <input 
                type="text" 
                className="myInput" 
                placeholder="today is ..."
                id="title"
                value={selectedDay.title}
                onChange={(e)=> editMyMeal("title", e.target.value)}
                />

                <textarea 
                placeholder="write your meal plan here "
                id='mealForDay'
                value={selectedDay.mealForDay}
                onChange={(e)=> editMyMeal("mealForDay", e.target.value)}
                />

                <textarea 
                placeholder="list of ingredients " 
                id="ingredients"
                value={selectedDay.ingredients}
                onChange={(e)=> editMyMeal("ingredients", e.target.value)}
                />
        </div>
    )
}
export default MyMeals;