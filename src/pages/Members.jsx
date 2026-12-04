import { useEffect, useRef, useState } from 'react';
import Member from '../members.jsx';

export default function Members({ members, onSaveMember, onDeleteMember }) {
  const memberDialogRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    details: '',
    roles: '',
    pronouns: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    const dialog = memberDialogRef.current;
    if (!dialog) return;

    if (isFormOpen && !dialog.open) dialog.showModal();
    if (!isFormOpen && dialog.open) dialog.close();
  }, [isFormOpen]);

  const resetForm = () => {
    setForm({ name: '', details: '', roles: '', pronouns: '' });
    setEditingId(null);
  };

  const closeForm = () => {
    resetForm();
    setIsFormOpen(false);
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
        pronouns: form.pronouns.trim(),
      },
      editingId,
    );
    closeForm();
  };

  const startEditing = (member) => {
    setForm({
      name: member.name,
      details: member.details,
      roles: member.roles,
      pronouns: member.pronouns ?? '',
    });
    setEditingId(member.id);
    setIsFormOpen(true);
  };

  return (
    <section className="members-page" aria-labelledby="members-heading">
      <header className="members-header">
        <div>
          <h1 id="members-heading">Members</h1>
          <p className="page-description">
            add members to your system; customize them to your will
          </p>
        </div>
        <div className="members-header-actions">
          <span className="member-count">
            {members.length} {members.length === 1 ? 'Member' : 'Members'}
          </span>
          <button
            className="button-primary"
            type="button"
            onClick={() => {
              resetForm();
              setIsFormOpen(true);
            }}
          >
            Add Member
          </button>
        </div>
      </header>
      <div className="members-workspace">
        <dialog
          aria-labelledby="member-form-heading"
          className="member-dialog"
          onClose={closeForm}
          ref={memberDialogRef}
        >
          <form className="member-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <h2 className="member-form-title" id="member-form-heading">
                {editingId == null ? 'Add a Member' : 'Edit Member'}
              </h2>
              <p>Add notes. Roles are optional.</p>
            </div>
            <label>
              Name
              <input
                autoComplete="name"
                autoFocus
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Name"
                required
                value={form.name}
              />
            </label>
            <label>
              Pronouns
              <input
                onChange={(event) =>
                  setForm({ ...form, pronouns: event.target.value })
                }
                placeholder="e.g. she/her, it/its"
                value={form.pronouns}
              />
            </label>
            <label>
              Notes
              <textarea
                onChange={(event) =>
                  setForm({ ...form, details: event.target.value })
                }
                placeholder="Notes about this Member"
                rows={2}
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
                {editingId == null ? 'Add Member' : 'Save changes'}
              </button>
              <button
                className="button-secondary"
                type="button"
                onClick={closeForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </dialog>
        <section className="directory" aria-labelledby="directory-heading">
         
          <div className="members-list" id="members-list">
            {members.length ? (
              members.map((member) => (
                <Member
                  key={member.id}
                  name={member.name}
                  details={member.details}
                  roles={member.roles}
                  pronouns={member.pronouns}
                  onEdit={() => startEditing(member)}
                  onDelete={() => {
                    if (editingId === member.id) closeForm();
                    onDeleteMember(member.id);
                  }}
                />
              ))
            ) : (
              <p className="empty-state">no members</p>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
