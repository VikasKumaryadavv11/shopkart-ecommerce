import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand: {50:"#eff6ff",100:"#dbeafe",500:"#2563eb",600:"#1d4ed8",700:"#1e40af",900:"#172554"}, accent:{400:"#f87171",500:"#dc2626",600:"#b91c1c"} },
    fontFamily: { sans: ["Inter","system-ui","sans-serif"] },
    keyframes: { fadeUp:{from:{opacity:"0",transform:"translateY(24px)"},to:{opacity:"1",transform:"translateY(0)"}}, marquee:{from:{transform:"translateX(0)"},to:{transform:"translateX(-50%)"}}, float:{'0%,100%':{transform:"translateY(0)"},'50%':{transform:"translateY(-10px)"}} },
    animation: { fadeUp:"fadeUp .8s ease both", marquee:"marquee 28s linear infinite", float:"float 5s ease-in-out infinite" }
  }},
  plugins: []
};
export default config;
