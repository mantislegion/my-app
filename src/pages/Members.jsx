import { useState } from 'react';
import Member from '../members.jsx';

export default function Members({ members, onSaveMember, onDeleteMember }) {
  const [form, setForm] = useState({ name: '', details: '', roles: '' });
  const [editingId, setEditingId] = useState(null);

  const resetForm = () => {
    setForm({ name: '', details: '', roles: '' });
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    if (!name) return;

    onSaveMember(
      {
        name,
        details: form.details.trim(),
        roles: form.roles.trim(),
      },
      editingId,
    );
    resetForm();
  };

  const startEditing = (member) => {
    setForm({
      name: member.name,
      details: member.details,
      roles: member.roles,
    });
    setEditingId(member.id);
  };

  return (
    <section className="members-page" aria-labelledby="members-heading">
      <header className="members-header">
        <div>
          <h1 id="members-heading">Headmates</h1>
          <p className="page-description">
            Names, notes, and roles for your headmates.
          </p>
        </div>
        <span className="member-count">
          {members.length} {members.length === 1 ? 'headmate' : 'headmates'}
        </span>
      </header>
      <div className="members-workspace">
        <form className="member-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <h2 className="member-form-title">
              {editingId == null ? 'Add a headmate' : 'Edit headmate'}
            </h2>
            <p>Add notes. Roles are optional.</p>
          </div>
          <label>
            Name
            <input
              autoComplete="name"
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="Name"
              required
              value={form.name}
            />
          </label>
          <label>
            Notes
            <textarea
              onChange={(event) =>
                setForm({ ...form, details: event.target.value })
              }
              placeholder="Notes about this headmate"
              rows={3}
              value={form.details}
            />
          </label>
          <label>
            System roles
            <input
              onChange={(event) =>
                setForm({ ...form, roles: event.target.value })
              }
              placeholder="e.g. host, protector"
              value={form.roles}
            />
          </label>
          <div className="member-actions">
            <button className="button-primary" type="submit">
              {editingId == null ? 'Add headmate' : 'Save changes'}
            </button>
            {editingId != null && (
              <button
                className="button-secondary"
                type="button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        <section className="directory" aria-labelledby="directory-heading">
          <div className="directory-heading">
            <div>
              <h2 id="directory-heading">In this system</h2>
              <p>Headmates you've added</p>
            </div>
          </div>
          <div className="members-list" id="members-list">
            {members.length ? (
              members.map((member) => (
                <Member
                  key={member.id}
                  name={member.name}
                  details={member.details}
                  roles={member.roles}
                  onEdit={() => startEditing(member)}
                  onDelete={() => {
                    if (editingId === member.id) resetForm();
                    onDeleteMember(member.id);
                  }}
                />
              ))
            ) : (
              <p className="empty-state">
                No headmates yet. Add someone with the form.
              </p>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
