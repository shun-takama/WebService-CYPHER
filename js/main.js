import { initHamburger } from "./modules/hamburger.js";
import { initFadein } from "./modules/fadein.js";
import { initFloatbutton } from "./modules/floatbutton.js";

document.addEventListener("DOMContentLoaded", () => {
  initHamburger();
  initFadein();
  initFloatbutton();
});
