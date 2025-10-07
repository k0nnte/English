import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "English" },
    { name: "description", content: "Welcome to English App" },
  ];
}

export default function Home() {
  return <Welcome />;
}
