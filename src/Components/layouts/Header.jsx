import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  let navigate = useNavigate();
  const handleClick = () => {
    navigate("/about");
  };
  //   agulo hocce Link er kj
  return (
    <>
      <div onClick={handleClick}>About</div>
      <li>
        <Link to={"/about"}>About</Link>
      </li>
    </>
  );
};

export default Header;
