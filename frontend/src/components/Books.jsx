import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBooksByCateg, getBooksBySearch } from "../../utils";
import { IoHome } from "react-icons/io5";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaHome,
  FaLinkedin,
} from "react-icons/fa";
import { FaStar } from "react-icons/fa";

export const Books = () => {
  const { categId, searchedWord } = useParams();
  const [books, setBooks] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    if (categId) {
      getBooksByCateg(setBooks, categId);
    }else {
      getBooksBySearch(setBooks,searchedWord)
    }
  }, []);
  
  console.log(books);

  return (
    <div className="container">
      <div className="header">
        <div className="headerText">
          <IoHome onClick={() => navigate("/")} size={24} className="homeBtn" />
          <h1>
            Olvasni <span style={{ color: "plum" }}>jó</span>!
          </h1>
        </div>
      </div>
      <div className="cards">
        {books &&
          books.map((obj) => (
            <div key={obj.id} className="card">
              <img src={obj.cover} alt="" srcset="" className="cardImg" />
              <div className="cardDetails">
                <h3 className="cardTitle">{obj.title}</h3>
                <p className="author">{obj.author}</p>
                <p className="cardCateg">{obj.name}</p>
                <p className="descr">{obj.description}</p>
                  {
                    <div className="ratings">
                      értékelés:
                      {Array.from({ length: obj.rating }, (_, i) => (
                        <FaStar key={i} size={24} style={{ color: "yellow" }} />
                      ))}
                    </div>
                  }
              </div>
            </div>
          ))}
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
