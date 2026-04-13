import { slide as Menu } from "react-burger-menu";
import { useState } from "react";
import { useEffect } from "react";

function App() {
  const [data, setData] = useState([]);
  console.log(data);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  async function getData() {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  if (loading) return <p>...Loading</p>;
  if (error) return <p>{error}</p>;
  return (
    <div>
      <div className="bg-blue-50 min-h-screen p-6 ">
        <div className="rounded-md shadow-md">
          <MenuBar />
          <Exam onAPI={getData} />
          <UIDesign />
          <TopCategorise />
          <ShowExamAOI data={data} />
        </div>
      </div>
    </div>
  );
}
export default App;
function MenuBar() {
  return (
    <div className="bg-white p-3  rounded-lg mb-6 flex justify-between shadow-xl shadow-purple-400/100">
      <div className="md:flex md:visible hidden ">
        <span>
          <i className="fa-solid fa-phone text-blue-500 text-3xl"></i>
        </span>
        <p>Your</p>
        <span>Logo</span>
      </div>
      <SideBar />

      <div className="flex md:w-[40%] justify-between w-[80%] lg:w-[23%]">
        <div className="flex text-sm rounded-full border-gray-500 border-4 px-3">
          <i className="fa-solid fa-magnifying-glass mt-1 mr-2 text-2xl text-blue-600 "></i>
          <div className="mt-2">
            <p>Search for Exam</p>
          </div>
        </div>
        <div className="rounded-full border-4 border-gray-200 mx-2 px-3 ">
          <i className="fa-solid fa-graduation-cap text-xl text-blue-500 mt-1 "></i>
        </div>
        <div className="rounded-full border-4 border-gray-200">
          <ChooseProfile />
        </div>
        <div>
          <i className="fa-solid fa-angle-right text-2xl mt-3"></i>
        </div>
      </div>
    </div>
  );
}
function ShowExamAOI({ data }) {
  return (
    <div className="my-5">
      {data.map((e) => (
        <div key={e.id}>
          <h3>{e.title}</h3>
        </div>
      ))}
    </div>
  );
}
let profiles = [
  { id: 1, src: "./assets/apple.jpg" },
  { id: 2, src: "./assets/ibu.jpg" },
  { id: 3, src: "./assets/vaccin.jpg" },
];
function ChooseProfile() {
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  return (
    <div className="relative ">
      {/* selected for profile */}
      <div onClick={() => setOpen(!open)} className="cursor-pointer">
        {profile ? (
          <img src={profile} className="w-12 h-12 rounded-full "></img>
        ) : (
          <div className="w-12 h-12 rounded-full ">
            <i className="fa-solid fa-circle-user text-purple-400 text-5xl pr-3"></i>
          </div>
        )}
      </div>
      {/* dropDown list */}
      {open && (
        <div className="absolute  bg-purple-200  ">
          {profiles.map((e) => (
            <img
              src={e.src}
              key={e.id}
              className="w-12 h-12 rounded-full cursor-pointer "
              onClick={() => {
                setProfile(e.src);
                setOpen(false);
              }}
            ></img>
          ))}
        </div>
      )}
    </div>
  );
}
export function SideBar() {
  const [isOpen, setIsOpen] = useState(false);
  const links = (
    <>
      <div className="flex flex-col md:flex-row justify-center items-center mt-2 ml-5 md:ml-5 text-md ">
        <a href="#me" className=" hover:text-gray-600 md:mx-4">
          Home
        </a>
        <a href="#course " className=" hover:text-gray-600 md:mx-4">
          Course
        </a>
        <a href="#about" className=" hover:text-gray-600 md:mx-4">
          About Us
        </a>
        <a href="#blog" className=" hover:text-gray-600 md:mx-4">
          Blog
        </a>
      </div>
    </>
  );
  return (
    <div>
      <div className="md:hidden relative right-0">
        <Menu
          isOpen={isOpen}
          onStateChange={(state) => setIsOpen(state.isOpen)}
        >
          {links}
        </Menu>
      </div>
      <div className="hidden md:flex ">{links}</div>
    </div>
  );
}
function Exam({ onAPI }) {
  return (
    <div className="ml-4">
      <div className="flex px-5 md:flex-row flex-col ">
        <div className="mt-5 md:w-[80%]  w-full mr-10  p-4 flex flex-col justify-center font-bold text-3xl">
          <h1 className="capitalize  pt-5">
            Unlock your potential with online courses
          </h1>
          <div className="px-8 text-sm my-5">
            <p>Learn from the best instructors anytime, anywhere.</p>
          </div>
          <SearchBar onAPI={onAPI} />
        </div>
        <div className="md:w-[50%] md:h-[70vh] rounded-full h-[40vh]  w-[100%]">
          <img
            src="./assets/labtop.jpg"
            className="md:w-[100%] h-[100%]  rounded-full w-[100%]  "
          />
        </div>
      </div>
    </div>
  );
}
function SearchBar({ onAPI }) {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);

  function handleAdd() {
    setList([...list, input]);
    setInput("");
  }

  return (
    <div className="flex bg-purple-100 w-[100%]  my-4 shadow-lg shadow-purple-300/90 md:justify-between">
      <div className="flex bg-white rounded-md w-[80%]">
        <span className="mx-4 py-1">
          <i className="fa-solid fa-magnifying-glass"></i>
        </span>
        <input
          type="text"
          placeholder="Shard do you want to learn?"
          className="  rounded-md bg-white text-sm w-[100%]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        ></input>
      </div>
      <button
        className="px-2 py-2 bg-purple-600  text-white rounded-md ml-2 text-sm hover:bg-purple-400"
        onClick={() => {
          onAPI();
          handleAdd();
        }}
      >
        Start Exam
      </button>
    </div>
  );
}
function UIDesign() {
  return (
    <div className="flex my-3 md:w-[50%] w-[100%]">
      <div className="flex rounded-lg bg-white mx-3 w-[50%] px-4">
        <div className="mr-3 mt-4">X</div>
        <div className="text-sm">
          <h6>here</h6>
          <span>000+</span>
          <p>Cent Courses</p>
        </div>
      </div>
      <div className="flex rounded-lg bg-white mx-3 w-[50%] px-4">
        <div className="mr-3 mt-4">X</div>
        <div className="text-sm">
          <h6>here</h6>
          <span>000+</span>
          <p>Cent Courses</p>
        </div>
      </div>
      <div className="flex rounded-lg bg-white mx-3 w-[50%] px-4 ">
        <div className="mr-3 mt-4">X</div>
        <div className="text-sm">
          <h6>here</h6>
          <span>000+</span>
          <p>Cent Courses</p>
        </div>
      </div>
    </div>
  );
}
let information = [
  {
    id: 1,
    Name: "Design",
    Type: "Online",
  },
  {
    id: 2,
    Name: "Design",
    Type: "Online",
  },
  {
    id: 3,
    Name: "Design",
    Type: "Online",
  },
  {
    id: 4,
    Name: "Design",
    Type: "Online",
  },
];
function TopCategorise() {
  return (
    <div className="flex">
      <div className=" rounded-md bg-white mx-3 flex  ">
        <div>
          <img></img>
        </div>
        <div>
          {information.map((e) => {
            return (
              <div>
                <p>{e.Name}</p>
                <span>{e.Type}</span>
                <p>{e.id}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
