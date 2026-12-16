import {Outlet,Link} from "react-router-dom";
import { useState,useEffect } from "react";
import axios from 'axios';
import DeleteRecipe from "../compoments/DeleteRecipe";
function RecipeList() {
    const [recettes,setRecettes]=useState([]);
    useEffect(()=>{
        const getRecipes= async ()=>{
            try{
                let res=await axios.get("https://dummyjson.com/recipes");
                console.log(res);
                setRecettes(res.data.recipes);
                
            }catch(error){
                console.log(error);
            }
        }
        getRecipes();
    },[])
  function handleDelete(id) {
      setRecettes((prev) =>
        prev.filter((r) =>r.id!==id)
      );
      console.log('delete done');
  }
  return (
    <>
        <Outlet></Outlet>
        <div>
        {
            recettes.map((r)=>(
                <div key={r.id} style={{border:'2px solid',padding:'5px',margin:'10px'}}>
                    <p><b>titre:</b> {r.name}</p>
                    <p><b>catégorie:</b> {r.cuisine}</p>
                    <b>les ingrédients:</b>
                    <ul>
                        {r.ingredients.map(i=><li>{i}</li>)}
                    </ul>
                    <Link to={`/recipes/edit/${r.id}`}>Edit </Link>
                    <DeleteRecipe id={r.id} handleDelete={handleDelete}/>
                </div>
            ))
        }    
        </div>
    </>
  );
}

export default RecipeList;