import Client from "@/components/Client";
import Hero from "@/components/Hero";
import Community from "@/components/Community";
import Unlock from "@/components/Unlock";
import Achievements from "@/components/Achievements";
import Calender from "@/components/Calender";
import Demo from "@/components/Demo";

export default function Home() {
  return <div className="">
    <Hero/>
    <Client/>
    <Community/>
    <Unlock/>
    <Achievements/>
    <Calender/>
    <Demo/>
  </div>;
}
