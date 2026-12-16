// import {Link,Outlet} from "react-router-dom";
// function Home() {
//   return (
//     <>
//       <div>
//         <Link to='/recipes'>Recipe List</Link>{' | '}
//         <Link to='/recipes/add'>Add Recipe</Link>{' | '}
//       </div>
//       <Outlet></Outlet>        

//     </>
//   );
// }

// export default Home;


import { Link, Outlet } from "react-router-dom";

function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          Recipe<span>Book.</span>
        </div>

        <div className="nav-links">
          <Link to="/recipes">Home</Link>
          <Link to="/recipes/add">+ Add Recipe</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>
            Discover Your
            <br />
            Next <span>Favorite Meal!</span>
          </h1>

          <p>
            Explore delicious recipes, create your own dishes
            and organize your favorite meals in one place.
          </p>
        </div>
      </section>

      <Outlet />
    </>
  );
}

export default Home;
