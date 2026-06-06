import type { CSSProperties, DetailedHTMLProps, HTMLAttributes } from "react";

type ModelViewerProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src?: string;
  alt?: string;
  "auto-rotate"?: boolean | string;
  "camera-controls"?: boolean | string;
  "camera-orbit"?: string;
  "shadow-intensity"?: string;
  exposure?: string;
  "environment-image"?: string;
  "rotation-per-second"?: string;
  style?: CSSProperties;
  className?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}

export {};
