import React, { useEffect } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import Banner from "../../Components/Banner/Banner";
import TrendingBlog from "../../Components/TrendingBlogs/TrendingBlog";
import blogs from "../../Utils/MockData";
import "./CategoryBlogs.css";
import { useState } from "react";
import { useParams } from "react-router-dom";
const CategoryBlogs = () => {
  const [currentCategory, setCurrentCategory] = useState("Programming");
  const {category}=useParams();
  console.log("LIne 12 : ",category)
  useEffect(()=>{
    if(category)
    {
      setCurrentCategory(category)
    }
  },[])
  return (
    <>
      {/* <Navbar/> */}
      <Banner />
      {/* <div className="my-2">
        <h1>Read blogs from</h1>
        <div className="d-flex justify-content-between">
          <div className="card" style={{ width: "18rem" }}>
            <img
              src="/media/programming.jpg"
              className="card-img-top"
              alt="..."
            />
            <div className="card-body">
              <h5 className="card-title">Programming</h5>
            </div>
          </div>

          <div>
            <div className="card" style={{ width: "18rem" }}>
              <img
                src="/media/cooking.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">cooking</h5>
              </div>
            </div>
          </div>
          <div>
            <div className="card" style={{ width: "18rem" }}>
              <img
                src="/media/Fitness.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Workouts</h5>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <div className="trending-blogs-section">
        <h1>{currentCategory}</h1>

        <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-2">
          {blogs.map(
            (blog) =>
              blog.category == currentCategory && <TrendingBlog blog={blog} />
          )}
        </div>
      </div>

      <br />
      <br />
      <br />
    </>
  );
};

export default CategoryBlogs;
