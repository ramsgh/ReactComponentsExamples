export function JsxExpressions() {
  const user = {
    firstName: 'Alex',
    lastName: 'Rivera',
    role: 'Fullstack Engineer',
    skillsCount: 12
  };

  const calculateExperience = (startYear) => new Date().getFullYear() - startYear;

  return (
    <div className="card">
      <h3>👤 User Profile (JSX Expressions)</h3>
      <p><strong>Name:</strong> {user.firstName.toUpperCase()} {user.lastName.toUpperCase()}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Experience:</strong> {calculateExperience(2018)} years in tech</p>
      <p><strong>Status:</strong> {user.skillsCount > 5 ? 'Senior Level' : 'Junior Level'}</p>
    </div>
  );
}
