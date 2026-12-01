
import { useEffect } from "react";

export default function RenderLogger({ name }) {
  console.log(`${name} rendered`);

  useEffect(() => {
    console.log(`${name} committed to the DOM`);
  });

  return null;
}
