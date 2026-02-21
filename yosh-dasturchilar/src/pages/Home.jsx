import CourseCard from "../components/CourseCard";

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Yosh Dasturchilar 🚀</h1>
      <CourseCard title="React Basic" level="1" />
      <CourseCard title="JavaScript Advanced" level="2" />
    </div>
  );
}

export default Home;