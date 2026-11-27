export function HelloGreet() {
  const frameworkName = 'React';
  const releaseYear = 2015;

  return (
    <div >
      <h2>🚀 Again to {frameworkName}!</h2>
      <p>Created by Meta in {releaseYear} (over {new Date().getFullYear() - releaseYear} years ago).</p>
    </div>
  );
}
