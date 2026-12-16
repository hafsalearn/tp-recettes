// import { Route,Routes} from "react-router-dom";
// import './App.css';
// import Home from './pages/Home';
// import RecipeList from './pages/RecipeList';
// import AddRecipe from './compoments/AddRecipe';
// import UpdateRecipe from './compoments/UpdateRecipe';
// function App() {
//   return (
//     <>
//       <Home />
//       <Routes>
//         <Route path="/recipes" element={<RecipeList />}>
//           <Route path="add" element={<AddRecipe />}></Route>
//           <Route path="edit/:id" element={<UpdateRecipe />}></Route>
//         </Route>      
//       </Routes>
//     </>

//   );
// }

// export default App;
import { Route, Routes } from "react-router-dom";
import './App.css';

import Home from './pages/Home';
import RecipeList from './pages/RecipeList';
import AddRecipe from './compoments/AddRecipe';
import UpdateRecipe from './compoments/UpdateRecipe';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}>
        <Route path="recipes" element={<RecipeList />} />
        <Route path="recipes/add" element={<AddRecipe />} />
        <Route path="recipes/edit/:id" element={<UpdateRecipe />} />
      </Route>
    </Routes>
  );
}

export default App;