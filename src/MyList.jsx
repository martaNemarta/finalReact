const MyList =({mealPlans, addMeal, deleteDay, selectedDay, setSelectedDay})=>{
    return(
        <div>
            <div>
                <h1>Weekly meal plan ideas </h1>
                <button className="button-add" onClick={addMeal}>Add</button>
            </div>
            <div>
                {mealPlans.map(({id, title, mealForDay})=>(
                    <div className={`meal ${id === selectedDay ? 'selected' : 'default'}`} key={id} 
                    onClick={()=> setSelectedDay(id)}>
                        <p className="field">{title}</p>
                        <p  className="field">{mealForDay.substring(0,60)}</p>
                        <button className="button-delete" onClick={()=> deleteDay(id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default MyList;