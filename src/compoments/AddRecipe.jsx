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
//   return (
//     <>
//         <h1>Add Recipe</h1>
//         <form onSubmit={(e)=>handleClick(e)}>
//             titre:
//             <input type="text" value={recipe.name} 
//                    onChange={(e)=>setRecipe(prev=>({...prev,name:e.target.value}))}
//             /><br></br>
//             category:
//             <input type="text" value={recipe.cuisine} 
//                    onChange={(e)=>setRecipe(prev=>({...prev,cuisine:e.target.value}))}
//             /><br></br>
//             ingredients
//             <input type="text" value={ingredient} 
//                    onChange={(e) => setIngredient(e.target.value)}
//             /><button type="button" onClick={addIngredient}>+</button><br></br>
//             {recipe.ingredients.map((i, index)=><span key={index}>{i} </span>)}<br></br>
//             <button type="submit">Add</button>
//         </form>
//     </>
//   );

return (
  <div className="form-container">

    <h2>🍴 Add New Recipe</h2>

    <p className="form-description">
      Share your delicious recipe with us!
    </p>

    <form onSubmit={handleClick}>

      <div className="form-group">
        <label>Recipe Name</label>
        <input
          type="text"
          placeholder="Enter recipe name"
          value={recipe.name}
          onChange={(e) =>
            setRecipe(prev => ({
              ...prev,
              name: e.target.value
            }))
          }
        />
      </div>

      <div className="form-group">
        <label>Cuisine</label>
        <input
          type="text"
          placeholder="Example: Italian"
          value={recipe.cuisine}
          onChange={(e) =>
            setRecipe(prev => ({
              ...prev,
              cuisine: e.target.value
            }))
          }
        />
      </div>

      <div className="form-group">
        <label>Ingredients</label>

        <input
          type="text"
          placeholder="Enter an ingredient"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
        />

        <button
          type="button"
          className="btn btn-primary"
          onClick={addIngredient}
        >
          + Add Ingredient
        </button>
      </div>

      <div className="ingredient-list">
        {recipe.ingredients.map((i, index) => (
          <span className="ingredient-item" key={index}>
            {i}
          </span>
        ))}
      </div>

      <button className="btn btn-primary form-submit" type="submit">
        Add Recipe +
      </button>

    </form>
  </div>
);

}

export default AddRecipe;