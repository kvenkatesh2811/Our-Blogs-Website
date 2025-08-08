import React from "react";
import "./DedicatedBlog.css";
import Banner from "../../Components/Banner/Banner";
import { useState, useEffect } from "react";
import blogs from "../../Utils/MockData";
import { useParams } from "react-router-dom";
const DedicatedBlog = () => {
  const [blogID, setBlogID] = useState(2);
  const [blog, setBlog] = useState("");
  let blogToDisplay = blogs.filter((blog) => blog.id == blogID)[0];
  console.log(blogToDisplay);
  const { id } = useParams();
  useEffect(() => {
    if (id) {
      setBlogID(id);
    }
  }, []);
  return (
    <div>
      <Banner />
      <h1>{blogToDisplay.title}</h1>
      <h6>{blogToDisplay.category}</h6>
      <p>{blogToDisplay.content}</p>
    </div>
  );
};

export default DedicatedBlog;
