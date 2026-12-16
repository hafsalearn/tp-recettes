import axios from 'axios';
function DeleteRecipe({id,handleDelete}) {
    async function deleteData(){
       try {
            const response = await axios.delete(`https://dummyjson.com/recipes/${id}`);
            console.log(response.data);
            handleDelete(id);

        } catch (error) {
            console.log(error);
        }
    }    
    // return (
    //     <button onClick={deleteData}>Supprimer </button>
    // );
    return (
    <button className="btn btn-delete" onClick={deleteData}>
        🗑 Delete
    </button>
    );
}

export default DeleteRecipe;