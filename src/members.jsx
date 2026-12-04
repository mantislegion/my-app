import './member.css';

export default function Member({ name, details, roles, onEdit, onDelete }) {
  return (
    <article className="member-card">
      <h2>{name}</h2>
      {details && <p className="member-details">{details}</p>}
      {roles && (
        <p>
          <strong>System roles:</strong> {roles}
        </p>
      )}
      <div className="member-actions">
        <button type="button" onClick={onEdit}>
          Edit
        </button>
        <button type="button" onClick={onDelete}>
          Remove
        </button>
      </div>
    </article>
  );
}
