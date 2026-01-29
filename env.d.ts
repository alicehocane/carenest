
// Fix: Use the NodeJS namespace to properly augment global process.env without redeclaration conflicts or modifier mismatches.
declare namespace NodeJS {
  interface ProcessEnv {
    API_KEY: string;
  }
}

declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.svg';
