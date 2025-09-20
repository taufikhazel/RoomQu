import {
  IonPage,
  IonContent,
  IonFooter,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonModal,
  IonList,
  IonItem,
  IonHeader,
  IonTitle,
  IonLabel,
} from "@ionic/react";
import { useState } from "react";
import { list, settings } from "ionicons/icons";
import { GreetingHeader } from "../../components/GreetingHeader";
import { StatusCard } from "../../components/StatusCard";
import "./Homepage.css";

const Homepage: React.FC = () => {
  const userName = "Nopal";
  const [selectedButton, setSelectedButton] = useState<string | null>(null);
  const [masalah, setMasalah] = useState("");
  const [lampiran, setLampiran] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [showModal1, setShowModal1] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const handleCardClick = (title: string) => {
    setSelectedCard(title);
    setSelectedButton(null);
    setMasalah("");
    setLampiran(null);
    setPreview(null);
  };

  const handleBack = () => {
    setSelectedCard(null);
    setSelectedButton(null);
    setMasalah("");
    setLampiran(null);
    setPreview(null);
  };

  return (
    <IonPage>
      <IonContent className="dashboard-content">
        <GreetingHeader name={userName} />

        <div style={{ padding: "10px" }}>
          {selectedCard === null ? (
            <>
              <StatusCard
                title="Ready"
                count={10}
                subCount={[
                  { label: "Proses", value: 5 },
                  { label: "Used", value: 5 },
                ]}
                color="blue"
                onClick={() => handleCardClick("Ready")}
              />
              <StatusCard
                title="Masalah"
                count={3}
                color="red"
                onClick={() => handleCardClick("Masalah")}
              />
              <StatusCard
                title="Absensi"
                count={0}
                color="green"
                onClick={() => handleCardClick("Absensi")}
              />
            </>
          ) : (
            <>
              {selectedCard === "Masalah" && (
                <StatusCard
                  title="Masalah"
                  count={3}
                  color="red"
                  onClick={() => {}}
                  showButton={false}
                >
                  <IonList>
                    <IonItem>QB - 02/12A</IonItem>
                    <IonItem>QB - 02/13A</IonItem>
                    <IonItem>QB - 02/14A</IonItem>
                  </IonList>
                </StatusCard>
              )}

              {selectedCard === "Ready" && (
                <StatusCard
                  title="Ready"
                  count={10}
                  subCount={[
                    { label: "Proses", value: 5 },
                    { label: "Used", value: 5 },
                  ]}
                  color="blue"
                  onClick={() => {}}
                  showButton={false}
                >
                  {!selectedButton ? (
                    <div className="scroll-box">
                      <IonButton
                        color="primary"
                        onClick={() => setSelectedButton("Room 101")}
                      >
                        Room 101
                      </IonButton>
                      <IonButton
                        color="primary"
                        onClick={() => setSelectedButton("Room 102")}
                      >
                        Room 102
                      </IonButton>
                      <IonButton
                        color="primary"
                        onClick={() => setSelectedButton("Room 103")}
                      >
                        Room 103
                      </IonButton>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      <IonItem>
                        <IonLabel position="stacked">Masalah</IonLabel>
                        <textarea
                          value={masalah}
                          placeholder="Masukkan masalah"
                          style={{ width: "100%", padding: "5px", color: "black" }}
                          onChange={(e) => setMasalah(e.target.value)}
                        />
                      </IonItem>

                      <IonItem>
                        <IonLabel position="stacked">Lampiran</IonLabel>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files ? e.target.files[0] : null;
                            setLampiran(file);
                            if (file) {
                              setPreview(URL.createObjectURL(file));
                            } else {
                              setPreview(null);
                            }
                          }}
                        />
                      </IonItem>

                      {preview && (
                        <div style={{ marginTop: "10px" }}>
                          <img
                            src={preview}
                            alt="Preview Lampiran"
                            style={{ width: "100%", maxHeight: "100px", objectFit: "contain" }}
                          />
                        </div>
                      )}

                      <IonButton
                        color="primary"
                        onClick={() => {
                          console.log("Masalah:", masalah);
                          console.log("Lampiran:", lampiran);
                        }}
                      >
                        Submit
                      </IonButton>

                      <IonButton
                        color="medium"
                        fill="outline"
                        onClick={() => setSelectedButton(null)}
                      >
                        Kembali
                      </IonButton>
                    </div>
                  )}
                </StatusCard>
              )}

              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <IonButton onClick={handleBack} color="primary">
                  Kembali
                </IonButton>
              </div>
            </>
          )}
        </div>
      </IonContent>

      <IonFooter>
        <IonToolbar className="footer-toolbar">
          <IonButtons>
            <IonButton onClick={() => setShowModal1(true)}>
              <IonIcon icon={list} />
            </IonButton>
            <IonButton onClick={() => setShowModal2(true)}>
              <IonIcon icon={settings} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonFooter>

      {/* Modal 1 */}
      <IonModal isOpen={showModal1} onDidDismiss={() => setShowModal1(false)}>
        <IonHeader>
          <IonToolbar className="custom-footer-toolbar">
            <IonTitle>Daftar Item</IonTitle>
            <IonButtons slot="end">
              <IonButton onClick={() => setShowModal1(false)}>Tutup</IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <IonList>
            <IonItem>Item 1</IonItem>
            <IonItem>Item 2</IonItem>
            <IonItem>Item 3</IonItem>
          </IonList>
        </IonContent>
      </IonModal>

      {/* Modal 2 */}
      <IonModal isOpen={showModal2} onDidDismiss={() => setShowModal2(false)}>
        <IonHeader>
          <IonToolbar>
            <IonTitle>Pengaturan</IonTitle>
            <IonButtons slot="end">
              <IonButton onClick={() => setShowModal2(false)}>Tutup</IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <IonList>
            <IonItem>Edit Akun</IonItem>
            <IonItem>Edit Unit</IonItem>
            <IonItem>Edit Agent</IonItem>
          </IonList>
        </IonContent>
      </IonModal>
    </IonPage>
  );
};

export default Homepage;
