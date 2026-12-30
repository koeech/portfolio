import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Atmosphere from "@/components/Atmosphere";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import * as S from "@/components/Sections";
import { cvFileExists } from "@/lib/cv";

export default function Page() {
  const hasCv = cvFileExists();
  return (
    <>
      <Atmosphere />
      <Cursor />
      <ScrollProgress />
      <div className="relative z-10">
        <Nav />
        <main id="main">
          <Hero hasCv={hasCv} />
          <S.About />
          <S.Skills />
          <S.Tools />
          <S.Projects />
          <S.Journey />
          <S.Process />
          <S.Contact />
        </main>
        <S.Footer />
      </div>
    </>
  );
}
