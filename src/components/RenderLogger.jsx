
import { useEffect, useRef } from "react";

export default function RenderLogger({ name }) {
  const renderCount = useRef(0);

  renderCount.current += 1;

  useEffect(() => {
    console.log(`${name} committed to the DOM`);
  });

  console.log(`${name} render number: ${renderCount.current}`);

  return null;
}
