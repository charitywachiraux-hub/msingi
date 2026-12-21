import "./style.css";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { createApp } from "vue";
import { mount } from "svelte";
import ReactDemo from "./ReactDemo";
import VueDemo from "./VueDemo.vue";
import SvelteDemo from "./SvelteDemo.svelte";

createRoot(document.getElementById("react")!).render(createElement(ReactDemo));
createApp(VueDemo).mount("#vue");
mount(SvelteDemo, { target: document.getElementById("svelte")! });
document.getElementById("dark")!.onclick = () => document.documentElement.classList.toggle("dark");
