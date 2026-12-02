import {useEffect, useState} from "react";
import {continueRender, delayRender, staticFile} from "remotion";

export const useNotoSerifSc = () => {
  const [handle] = useState(() => delayRender("Loading Noto Serif SC"));

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = staticFile("assets/art-deco/fonts/noto-serif-sc/package/wght.css");

    const loadFont = () => {
      Promise.all([
        document.fonts.load('650 96px "Noto Serif SC Variable"', "黑金经典奢华"),
        document.fonts.load('500 40px "Noto Serif SC Variable"', "OBSIDIAN GOLD ART DECO"),
      ])
        .then(() => continueRender(handle))
        .catch((error) => {
          console.error("Failed to load Noto Serif SC", error);
          continueRender(handle);
        });
    };

    link.addEventListener("load", loadFont, {once: true});
    link.addEventListener(
      "error",
      (error) => {
        console.error("Failed to load Noto Serif SC stylesheet", error);
        continueRender(handle);
      },
      {once: true},
    );

    document.head.appendChild(link);
    return () => link.remove();
  }, [handle]);
};
