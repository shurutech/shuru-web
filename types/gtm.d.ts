// Google Tag Manager TypeScript declarations

interface DataLayerObject {
  event: string;
  [key: string]: unknown;
}

interface Window {
  dataLayer: DataLayerObject[];
}
