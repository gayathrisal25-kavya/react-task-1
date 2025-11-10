import React from 'react'

function Map() {
    const numbers=[1,2,3,4,5];
    const names=["Gayu","Priya","Roshni"];
    const election=["student","faculty","Internship"];
    const vowels=['a','e','i','o','u'];
    const tasks=['sleeping','studying','Tasks','Review','repeat'];
    const food=['curd','biryani','sambar'];
  return (
    <div>
        <ul>
            {numbers.map((index)=>(<li key={index}>{index}</li>))}
            {names.map((name)=>(<li key={name}>{name}</li>))}
            {election.map((elect)=>(<li key={elect}>{elect}</li>))}
            {vowels.map((vow)=>(<li key={vow}>{vow}</li>))}
            {tasks.map((task)=>(<li key={task}>{task}</li>))}
            {food.map((food)=>(<li key={food}>{food}</li>))}
        </ul>
    </div>
  )
}

export default Map