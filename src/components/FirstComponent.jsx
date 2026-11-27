export default function FirstComponent() {
  const frameworkName = 'React';
  const releaseYear = 2013;

  return (
    <div className="card">
      <h2>🚀 Welcome to {frameworkName}!</h2>
      <p>Created by Meta in {releaseYear} (over {new Date().getFullYear() - releaseYear} years ago).</p>
    </div>
  );
}
