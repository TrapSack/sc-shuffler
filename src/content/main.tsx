import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import cssText from "@/index.css?inline";
import { App } from "@/app";

const HOST_ID = "tss-root";

const mount = () => {
  if (document.getElementById(HOST_ID)) return;

  const host = document.createElement("div");
  host.id = HOST_ID;
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });

  const style = document.createElement("style");
  style.textContent = cssText;
  shadow.appendChild(style);

  const mountPoint = document.createElement("div");
  shadow.appendChild(mountPoint);

  createRoot(mountPoint).render(
    <StrictMode>
      <App host={host} />
    </StrictMode>,
  );
};

mount();
