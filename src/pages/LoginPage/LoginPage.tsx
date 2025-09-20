import { IonPage, IonContent, IonIcon } from "@ionic/react";
import { chevronBack, eye, eyeOff } from "ionicons/icons";
import { useState, useRef } from "react";
import logo from "../../assets/Logo_RoomQu.png";
import "./LoginPage.css";

const LoginPage: React.FC = () => {
  const [step, setStep] = useState<"options" | "form">("options");
  const [role, setRole] = useState<string>("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const usernameRef = useRef<HTMLDivElement>(null);

  const selectRole = (r: string) => {
    setRole(r);
    setStep("form");
  };

  const resetForm = () => {
    setPassword("");
    setShowPassword(false);
    if (usernameRef.current) usernameRef.current.textContent = "";
  };

  return (
    <IonPage>
      <IonContent className="options" fullscreen>
        <div className="container">
          <img src={logo} alt="RoomQu Logo" className="landing-logo" />
          <h2 className="name">
            Room<span className="q">Q</span>u
          </h2>
          <p>
            Selamat Datang
            <br />
            {step === "options" ? "Login Sebagai" : role}
          </p>

          {step === "options" ? (
            <>
              <div className="custom-button" onClick={() => selectRole("Front Office")}>
                Front Office
              </div>
              <div className="custom-button" onClick={() => selectRole("House Keeping")}>
                House Keeping
              </div>
              <div className="custom-button" onClick={() => selectRole("Teknisi")}>
                Teknisi
              </div>
              <div className="custom-button" onClick={() => selectRole("Host")}>
                Host
              </div>
            </>
          ) : (
            <div className="form-box">
              <div className="form">
                <div
                  ref={usernameRef}
                  className="custom-input"
                  contentEditable
                  data-placeholder="Username"
                ></div>

                <div className="custom-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="custom-input"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <IonIcon
                    icon={showPassword ? eyeOff : eye}
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </div>

                <div
                  className="custom-button"
                  onClick={() => {
                    resetForm();
                    setStep("options");
                  }}
                >
                  Login
                </div>
                <div
                  className="custom-button"
                  style={{
                    backgroundColor: "#111",
                    color: "white",
                    border: "1px solid #4c6ef5",
                  }}
                  onClick={() => {
                    resetForm();
                    setStep("options");
                  }}
                >
                  Kembali
                </div>
              </div>
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default LoginPage;
