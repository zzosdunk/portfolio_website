import Navbar from "../../components/navbar/navbar";
import Experience from "../../containers/Experience/Experience";
import Projects from "../../containers/Projects/Projects";
import SkillsList from "../../components/skills/SkillsList";
import Footer from "../../containers/Footer/Footer";

function Author() {
    return (
        <>
            <Navbar />
            <Projects />
            <SkillsList />
            <Experience />
            <Footer />
        </>
    );
}

export default Author;
