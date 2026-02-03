import React from "react";

function Cards({ item }) {
  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
          <figure>
            <img src={item.image} alt="Book"
            onError={(e) => {
              e.target.src = "https://tse4.mm.bing.net/th/id/OIP.RgAVXeYE3WsnWQFzNkf2RwHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3";
            }} />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {item.title}
              <div className="badge badge-secondary">{item.genre}</div>
            </h2>
            <p>{item.author}</p>
            <div className="card-actions justify-between">
              <div className="">{item.description}</div>
              <div className=" cursor-pointer px-2 py-1 rounded-full border-[2px] hover:bg-pink-500 hover:text-white duration-200">
                favourites
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
