import {Link,Outlet} from "react-router-dom";
function Home() {
  return (
    <>
      <div>
        <Link to='/recipes'>Recipe List</Link>{' | '}
        <Link to='/recipes/add'>Add Recipe</Link>{' | '}
        <Link to='/recipes/edit/:id'>Update Recipe</Link>
      </div>
      <Outlet></Outlet>        

    </>
  );
}

export default Home;