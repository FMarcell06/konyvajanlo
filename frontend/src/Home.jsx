import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaHome,
  FaLinkedin,
} from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { getCategories } from "../utils";
import { useNavigate } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";

export const Home = () => {
  const [categories, setCategories] = useState([]);
  const [searchedWord, setSearchedWord] = useState("")

  const navigate = useNavigate()

  useEffect(() => {
    getCategories(setCategories);
  }, []);

  console.log(categories);

const handleSubmit = (e) => {
  e.preventDefault();
navigate("/booksbysearch/"+searchedWord)

}
  
  return (
    <div className="container">
      <div className="header">
        <div className="headerText">
          <IoHome onClick={()=>navigate("/")} size={24} className="homeBtn" />
          <h1>
            Olvasni <span style={{ color: "plum" }}>jó</span>!
          </h1>
        </div>
        <img src="header.png" className="headerImg" alt="" />
      </div>
      <div className="content">
        <form action="" className="form" onSubmit={handleSubmit}>
          <input type="text" name="" id="" placeholder="keresés..." className="formInput" value={searchedWord} onChange={(e)=>setSearchedWord(e.target.value)} />
          <button className="searchBtn"><IoSearchOutline size={14}/></button>
        </form>
        <div className="quote">
          Minden egyes könyv egy új világ, amit csak ki kell nyitnod.
          <br />
          Döntsd el, mit is olvass ezután?
          <br />
          Jó helyen jársz. Milyen műfajokat kedvelsz?
        </div>
      </div>

      <div className="menu">
        <h2>Döntsd el, mit is olvass ez után?</h2>
        <p>Jó helyen jársz. Milyen műfajokat kedvelsz?</p>
        <div className="categories">
          {categories &&
            categories.map((obj) => <button onClick={()=>navigate("/booksbycategory/"+obj.id)} className="categ" key={obj.id}>{obj.name}</button>)}
        </div>
      </div>

      <div className="footer">
        <p>Connect</p>
        <FaHome />
        <FaFacebook />
        <FaTwitter />
        <FaInstagram />
        <FaLinkedin />
      </div>
    </div>
  );
};
