import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="flex justify-center items-center flex-col text-center min-h-screen m-auto text-base-color bg-gradient-to-r from-gray-200 via-white to-gray-100">
      <div className="w-[90%] max-w-[1320px] mx-auto">
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-[150px] font-extrabold text-secondary-color tracking-widest">
            404
          </h1>
          <div className="bg-primary-color px-2 text-sm rounded rotate-12 absolute -ml-3 mt-4 border border-secondary-color">
            Page Not Found
          </div>
        </div>

        <h3 className="text-xl md:text-2xl lg:text-3xl mb-5 font-bold">
          <span className="text-secondary-color">OOPS!</span> NOTHING WAS FOUND
        </h3>
        <p className="text-base lg:text-xl ">
          <span>
            The page you are looking for might have been removed had its name
            changed or is temporarily unavailable.{" "}
          </span>
        </p>
        <button className="mt-5">
          <Link
            to="/"
            className="relative inline-block text-lg font-medium text-secondary-color group focus:outline-none focus:ring"
          >
            <button
              className="bg-primary-color text-center w-60 rounded-2xl h-14 relative text-black text-xl font-semibold group"
              type="button"
            >
              <div className="bg-secondary-color rounded-xl h-12 w-1/6 flex items-center justify-center absolute left-1 top-[4px] group-hover:w-[230px] z-10 duration-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1024 1024"
                  height="25px"
                  width="25px"
                >
                  <path
                    d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"
                    fill="#ffffff"
                  ></path>
                  <path
                    d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"
                    fill="#ffffff"
                  ></path>
                </svg>
              </div>
              <p className="translate-x-2">Back to Home</p>
            </button>
          </Link>
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;
