import React from "react";

function BlogCard({
  title,
  description,
  imageUrl,
  authorName,
  authorImg,
  readTime,
  comments,
  buttonText,
  onButtonClick,
}) {
  return (
    // Main Card Box (Left aur Right hisse ke liye 'flex')
    <div className="flex bg-white border border-gray-300 rounded-xl w-[750px] overflow-hidden shadow my-20">
      {/* Left Side: Main Image */}
      <img
        src={imageUrl}
        alt={title}
        className="w-2/5 object-cover my-3 mx-3 rounded-2xl"
      />

      {/* Right Side: Saara Content */}
      <div className="w-3/5 p-6 flex flex-col justify-between">
        {/* Title aur Description */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>

        {/*  Author details aur Button */}
        <div className="flex items-center justify-between mt-6">
          {/* Author Photo, Name aur Time */}
          <div className="flex items-center gap-3">
            <img
              src={authorImg}
              alt={authorName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-sm text-gray-800">
                {authorName}
              </p>
              <p className="text-xs text-gray-500">
                🕒 {readTime} &nbsp; 💬 {comments}
              </p>
            </div>
          </div>

          {/* Read More Button */}
          <button
            onClick={onButtonClick}
            className="border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100"
          >
            {buttonText}
          </button>
        </div> 
      </div>
    </div>
  );
}

export default BlogCard;
