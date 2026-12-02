import ZFooter from "@/components/footer/zfooter";
import PageWrapper from "@/components/loader/pagewrapper";
import About from "@/components/motion/about";
import Hero from "@/components/motion/hero";
import Project from "@/components/motion/project";
import Tech from "@/components/motion/tech";
import ZNavbar from "@/components/navbar/znavbar";
import ChatWidget from "@/components/chat/ChatWidget";

export default function Home() {
  return (
    <main>
      <PageWrapper>
        <ZNavbar />
        <Hero />
        <About />
        <Tech />
        <Project />
        <ZFooter />
        <ChatWidget />
      </PageWrapper>
    </main>
  );
}
