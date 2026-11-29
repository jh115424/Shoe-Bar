import "./topBar.css";

import chicagoFlag from "../assets/ChicagoFlag.svg";
import chicagoSkyline from "../assets/ChicagoSkyline.png";

export default function TopBar() {
  return (
    <>
      <div className="topHeaderBlogContainer">
        <img src={chicagoFlag} className="headerFlag" />
        <p className="blogTitle">Chicago Though My Lens</p>
        <div className="blogTitleMotto">
          Street scenes, skylines, and everything in between.
        </div>
        <img src={chicagoSkyline} className="headerSkyline" />
      </div>
      <div className="underLine"></div>
    </>
  );
}
