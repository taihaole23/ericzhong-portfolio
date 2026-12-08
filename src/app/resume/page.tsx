export const metadata = {
  title: "Resume — Eric Zhong",
};

export default function ResumePage() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "48px 16px" }}>
      <img
        src="/resume.webp"
        alt="Eric Zhong's resume"
        style={{ width: "100%", height: "auto", display: "block" }}
      />
    </main>
  );
}