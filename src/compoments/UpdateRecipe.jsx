import { useState,useEffect} from "react";
import axios from 'axios';
import {useParams} from 'react-router-dom';

function UpdateRecipe() {
  const {id}=useParams();
  const [editRecipe,setEditRecipe]=useState({
    name:'',
    cuisine:''
  });
  useEffect(()=>{
    async function getOldData(){
        try{
          let res=await axios.get(`https://dummyjson.com/recipes/${id}`);
          setEditRecipe({ name:res.data.name,cuisine:res.data.cuisine})                 
        }catch(error){
          console.log(error);
        }       
    }
    getOldData();    
    },[id])
    async function handleClick(e){
        e.preventDefault();
        try{
          let res=await axios.put(`https://dummyjson.com/recipes/${id}`,editRecipe); 
          console.log(res);                    
        }catch(error){
          console.log(error);
        }        
    }
  // return (
  //   <>
  //       <h1>update Recipe</h1>
  //       <form onSubmit={handleClick}>
  //           titre:
  //           <input type="text" value={editRecipe.name} 
  //                  onChange={(e)=>setEditRecipe((prev)=>({...prev,name:e.target.value}))}
  //           /><br></br>
  //           category:
  //           <input type="text" value={editRecipe.cuisine} 
  //                  onChange={(e)=>setEditRecipe((prev)=>({...prev,cuisine:e.target.value}))}
  //           /><br></br>
  //           <button type="submit">Save</button>
  //       </form>        

  //   </>
  // );
  
return (
  <div className="form-container">

    <h2>✏️ Update Recipe</h2>

    <p className="form-description">
      Edit your recipe details below.
    </p>

    <form onSubmit={handleClick}>

      <div className="form-group">
        <label>Recipe Name</label>

        <input
          type="text"
          value={editRecipe.name}
          onChange={(e) =>
            setEditRecipe(prev => ({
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
          value={editRecipe.cuisine}
          onChange={(e) =>
            setEditRecipe(prev => ({
              ...prev,
              cuisine: e.target.value
            }))
          }
        />
      </div>

      <button className="btn btn-primary form-submit" type="submit">
        Save Changes
      </button>

    </form>
  </div>
);

}

export default UpdateRecipe;
