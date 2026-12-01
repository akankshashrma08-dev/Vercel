
import imgUrl from "../assets/img12.jpg";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="hf bgi"
      style={{ backgroundImage: `url(${imgUrl})` }}
    >
      <nav className="fxc jsb p2">
        <h3 className="clr0">LOGO</h3>

        <div>
          <button
            onClick={() => navigate("/signup")}
            className="bg20 b1 fsm px2 sh2"
            style={{ color: "silver" }}
          >
            SignUp
          </button>

          <button
            onClick={() => navigate("/signin")}
            className="bg20 b1 fsm px2 sh2 ml2"
            style={{ color: "silver" }}
          >
            SignIn
          </button>
        </div>
      </nav>
    </div>
  );
}
