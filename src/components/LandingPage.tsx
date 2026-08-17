import UploadZone from "./UploadZone";

function LandingPage() {
  return (
    <main className="landing">
      <section className="hero">
        <h1>Create Viral Videos with AI</h1>

        <p>
          Upload your video. Tell AI your vision.
          We edit everything automatically.
        </p>

        <UploadZone />
      </section>
    </main>
  );
}

export default LandingPage;