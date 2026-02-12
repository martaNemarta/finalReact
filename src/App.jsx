import { use, useEffect, useState } from 'react'
import './App.css'
import MyList from './MyList'
import MyMeals from './MyMeals'
import { v4 as uuid } from 'uuid';


function App() {
  const [mealPlans, setMealPlans]=useState(localStorage.mealPlans ? JSON.parse(localStorage.mealPlans):[]);
  const [selectedDay, setSelectedDay] = useState(false);
  useEffect(()=>{
    localStorage.setItem('mealPlans', JSON.stringify(mealPlans))
  }, [mealPlans])

  const addMeal =()=>{
    const newMeal = {
      title: "Today is ...",
      id:uuid(),
      mealForDay:'',
      ingredients:""
    }
    setMealPlans([newMeal, ...mealPlans])
    console.log(newMeal);
  // console.log('it works the button add')
}
const deleteDay = (mealId)=>{
  setMealPlans(mealPlans.filter(({id})=> id !== mealId))
}
const updateDay = (myUpdatedMeals)=>{
  const updatedMeals = mealPlans.map((mealPlan)=>{
    if (mealPlan.id === myUpdatedMeals.id){
      return myUpdatedMeals
    }
    return mealPlan;
  })
  setMealPlans(updatedMeals)
}

const getActiveMeal = ()=>{
  return mealPlans.find(({id})=> id === selectedDay)
}
  return (
    <>
      <div className='App'>
        <MyList mealPlans={mealPlans} 
        addMeal={addMeal} 
        deleteDay={deleteDay} 
        selectedDay={selectedDay}
        setSelectedDay={setSelectedDay}/>

        <MyMeals 
        selectedDay={getActiveMeal()} 
        updateDay={updateDay}  />
      </div>
    </>
  )
}

export default App
