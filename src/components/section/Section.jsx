import "./Section.css";
import img from "../../assets/bentaly.avif";
import img1 from "../../assets/mercidy.avif";
import img2 from "../../assets/jag.avif";
import img3 from "../../assets/img.avif";
import img4 from "../../assets/lam.avif";
import img5 from "../../assets/porsche.avif";
import img6 from "../../assets/wok.avif";
import img7 from "../../assets/tesla.avif";

const Section = () => {
  return (
    <>
      <div style={{ gap: "20px" }}>
        <div style={{ display: "inline", gap: "20px" }}>
          <div style={{ display: "flex", gap: "20px" }}>
            <div className="box1">
              <div className="img1">
                <img src={img} alt="bentaly" />
              </div>
              <div>
                <h4>
                  Bentley Motors is a legendary British manufacturer of luxury
                  cars and SUVs, headquartered in Crewe, England
                </h4>
              </div>
            </div>
            <div className="box1">
              <div className="img1">
                <img src={img1} alt="mercidy" />
              </div>
              <div>
                <h4>
                  Mercedes-Benz is a premier German luxury automotive brand
                  headquartered in Stuttgart, Germany
                </h4>
              </div>
            </div>
            <div className="box1">
              <div className="img1">
                <img src={img2} alt="jag" />
              </div>
              <div>
                <h4>
                  Jaguar is a British luxury vehicle manufacturer headquartered
                  in Coventry, England
                </h4>
              </div>
            </div>
            <div className="box1">
              <div className="img1">
                <img src={img3} alt="BMW" />
              </div>
              <div>
                <h4>
                  BMW is a German luxury vehicle manufacturer headquartered in
                  Munich, Germany
                </h4>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            <div style={{ display: "flex", gap: "20px" }}>
              <div className="box1">
                <div className="img1">
                  <img src={img4} alt="Lamborghini" />
                </div>
                <div>
                  <h4>
                    Lamborghini is an Italian luxury sports car manufacturer
                    headquartered in Sant'Agata Bolognese, Italy
                  </h4>
                </div>
              </div>
              <div className="box1">
                <div className="img1">
                  <img src={img5} alt="Porsche" />
                </div>
                <div>
                  <h4>
                    Porsche is a German luxury sports car manufacturer
                    headquartered in Stuttgart, Germany
                  </h4>
                </div>
              </div>
              <div className="box1">
                <div className="img1">
                  <img src={img6} alt="Wok" />
                </div>
                <div>
                  <h4>
                    Wok is a Chinese luxury vehicle manufacturer headquartered
                    in Beijing, China
                  </h4>
                </div>
              </div>
              <div className="box1">
                <div className="img1">
                  <img src={img7} alt="Tesla" />
                </div>
                <div>
                  <h4>
                    Tesla is an American electric vehicle manufacturer
                    headquartered in Austin, Texas
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Section;
