// app/fonts.ts
import localFont from "next/font/local";

export const changaOne = localFont({
  src: [
    {
      path: "../../public/fonts/changa-one/changa-one-latin-400-italic.woff2",
      style: "italic",
      weight: "400",
    },
    {
      path: "../../public/fonts/changa-one/changa-one-latin-400-normal.woff2",
      style: "normal",
      weight: "400",
    },
  ],
  display: "block",
});
