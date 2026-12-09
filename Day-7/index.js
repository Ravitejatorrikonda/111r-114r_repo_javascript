/**
 * 
 * https://dummyjson.com/quotes

   https://dummyjson.com/todos

   https://jsonplaceholder.typicode.com/photos

   https://pokeapi.co/api/v2/pokemon/ditto

 */
fetch("https://pokeapi.co/api/v2/pokemon/ditto")
.then((res) => res.json())
.then((data) => {
    for(let i=0;i<data.past_abilities.length;i++){
        console.log(data.past_abilities[i].abilities[i].is_hidden
)
    }
})