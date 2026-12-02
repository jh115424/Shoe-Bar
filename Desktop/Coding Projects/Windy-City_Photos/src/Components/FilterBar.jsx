import "./filterBar.css";
import { useState } from "react";
import AvilInThePark from "../assets/AvilInThePark.jpg";
import ChristmasDecor from "../assets/ChristmasDecor.jpg";
import CindysBalcony from "../assets/CindysBalcony.jpg";
import Duck from "../assets/Duck.jpg";
import Flowers from "../assets/Flowers.jpg";
import HighRises from "../assets/HighRises.jpg";
import Latte from "../assets/Latte.jpg";
import MercedesBenz from "../assets/MercedesBenz.jpg";
import NightView from "../assets/NightView.jpg";
import ParkView from "../assets/ParkView.jpg";
import SearsTower from "../assets/SearsTower.jpg";
import SmokedSalmonBreakfast from "../assets/SmokedSalmonBreakfast.jpg";
import WholeFoods from "../assets/WholeFoods.jpg";
import WinterRoofTop from "../assets/WinterRooftop.jpg";

const imageMap = {
  "Avil In The Park": AvilInThePark,
  "Christmas Decor": ChristmasDecor,
  "Cindy's Balcony": CindysBalcony,
  Duck: Duck,
  Flowers: Flowers,
  HighRise: HighRises,
  Latte: Latte,
  Mercedes: MercedesBenz,
  Night: NightView,
  "Park View": ParkView,
  Sears: SearsTower,
  "Smoked Salmon": SmokedSalmonBreakfast,
  "whole Foods": WholeFoods,
  "Winter Roof": WinterRoofTop,
};

export default function FilterBar() {
  const [filterImages, setFilterImages] = useState("all");

  return (
    <div className="filterBarContainer">
      <button className="filterButton">ALL</button>
      <button className="parksButton">PARKS</button>
      <button className="skyLineButton">SKYLINE</button>
      <button className="nightButton">NIGHT</button>
      <button className="foodButton">FOOD & EATS</button>
    </div>
  );
}
