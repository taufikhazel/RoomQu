import { IonPage, IonContent } from "@ionic/react";
import { useEffect } from "react";
import { useHistory } from "react-router-dom";
import logo from "../../assets/Logo_RoomQu.png";
import "./LandingPage.css";

const LandingPage: React.FC = () => {
  const history = useHistory();

  useEffect(() => {
    const timer = setTimeout(() => {
      history.push("/login");
    }, 5000);
    return () => clearTimeout(timer);
  }, [history]);

  return (
    <IonPage>
      <IonContent className="landing" fullscreen>
        <div className="container">
          <div className="logo">
            <img src={logo} alt="RoomQu Logo" className="landing-logo" />
            <h2 className="name">
              Room<span className="q">Q</span>u
            </h2>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default LandingPage;
