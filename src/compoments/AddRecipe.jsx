import { useState} from "react";
import axios from 'axios';
function AddRecipe() {
    const [recipe,setRecipe]=useState({name:'',cuisine:'',ingredients:[]});
    const [ingredient, setIngredient] = useState('');

    function addIngredient() {
        setRecipe(prev =>({...prev,ingredients:[...prev.ingredients, ingredient]}));
        setIngredient('');
    }
    async function handleClick(e){
        e.preventDefault();
        try{
            let res=await axios.post("https://dummyjson.com/recipes/add",recipe);
            console.log(res.data);                           
        }catch(error){
            console.log(error);
        }        
    }
  return (
    <>
        <h1>Add Recipe</h1>
        <form onSubmit={(e)=>handleClick(e)}>
            titre:
            <input type="text" value={recipe.name} 
                   onChange={(e)=>setRecipe(prev=>({...prev,name:e.target.value}))}
            /><br></br>
            category:
            <input type="text" value={recipe.cuisine} 
                   onChange={(e)=>setRecipe(prev=>({...prev,cuisine:e.target.value}))}
            /><br></br>
            ingredients
            <input type="text" value={ingredient} 
                   onChange={(e) => setIngredient(e.target.value)}
            /><button type="button" onClick={addIngredient}>+</button><br></br>
            {recipe.ingredients.map((i, index)=><span key={index}>{i} </span>)}<br></br>
            <button type="submit">Add</button>
        </form>
    </>
  );
}

export default AddRecipe;