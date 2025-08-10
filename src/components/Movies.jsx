import React from "react";
import { movies } from "../data";
import { useState } from "react";

const Movies = () => {
  const [movieList, setMovieList] = useState(movies);

  const filterByCategory = (cat) => {
    setMovieList(movies.filter((data) => data.category == cat));
  };

  return (
    <>
      <div className="mx-auto" style={{ width: "1000px" }}>
        <div style={{ display: "flex", justifyContent: "center" , marginTop:"30px"}}>
          <button
            onClick={() => setMovieList(movies)}
            type="button"
            className="btn btn-outline-primary mx-3"
          >
            All
          </button>
          <button
            onClick={() => filterByCategory("Action")}
            type="button"
            className="btn btn-outline-secondary mx-3"
          >
            Action
          </button>
          <button
            onClick={() => filterByCategory("Thriller")}
            type="button"
            className="btn btn-outline-success mx-3"
          >
            Thriller
          </button>
          <button
            onClick={() => filterByCategory("Animation")}
            type="button"
            className="btn btn-outline-danger mx-3"
          >
            Animation
          </button>
          <button
            onClick={() => filterByCategory("Horror")}
            type="button"
            className="btn btn-outline-warning mx-3"
          >
            Horror
          </button>
          <button
            onClick={() => filterByCategory("Drama")}
            type="button"
            className="btn btn-outline-info mx-3"
          >
            Drama
          </button>
          <button
            onClick={() => filterByCategory("Sci-Fi")}
            type="button"
            className="btn btn-outline-light mx-3"
          >
            Sci-Fi
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "2rem",
          width: "1200px",
          textAlign: "center",
          margin: "auto",
          marginTop: "4rem",
        }}
      >
        {movieList.map((data) => (
          <div key={data.id} style={{ textAlign: "center" }}>
            <div
              style={{
                padding: "10px",
                width: "250px",
                height: "400px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#000",
                color: "#ddd",
              }}
              className="card"
            >
              <img
                src={data.poster_path}
                style={{
                  width: "200px",
                  height: "280px",
                  borderRadius: "10px",
                  border: "2px solid yellow",
                }}
              />
              <h5 style={{ marginTop: "10px" }}>{data.title}</h5>
              <p>Release date: {data.release_date}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Movies;
