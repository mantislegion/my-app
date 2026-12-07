import { useEffect, useRef, useState } from 'react';
import Member, {
  getDefaultAvatarColor,
  MemberAvatar,
  MemberRoleTags,
} from '../members.jsx';
import { capitalizeTerm, pluralizeTerm } from '../hooks/useTerminology.js';
import MarkdownText from '../MarkdownText.jsx';

const MAX_MEMBER_COLUMNS = 8;

export default function Members({
  members,
  onSaveMember,
  onDeleteMember,
  terminology,
}) {
  const memberTerm = terminology.memberTerm;
  const memberTermTitle = capitalizeTerm(memberTerm);
  const memberTermsTitle = capitalizeTerm(pluralizeTerm(memberTerm));
  const systemTerm = terminology.systemTerm;
  const systemTermTitle = capitalizeTerm(systemTerm);
  const memberDialogRef = useRef(null);
  const memberViewDialogRef = useRef(null);
  const memberRemovalDialogRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    details: '',
    roles: '',
    pronouns: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [cardColumns, setCardColumns] = useState(1);
  const [viewingMember, setViewingMember] = useState(null);
  const [pendingRemoval, setPendingRemoval] = useState(null);

  useEffect(() => {
    const dialog = memberDialogRef.current;
    if (!dialog) return;

    if (isFormOpen && !dialog.open) dialog.showModal();
    if (!isFormOpen && dialog.open) dialog.close();
  }, [isFormOpen]);

  useEffect(() => {
    const dialog = memberViewDialogRef.current;
    if (!dialog) return;

    if (viewingMember && !dialog.open) dialog.showModal();
    if (!viewingMember && dialog.open) dialog.close();
  }, [viewingMember]);

  useEffect(() => {
    const dialog = memberRemovalDialogRef.current;
    if (!dialog) return;

    if (pendingRemoval && !dialog.open) dialog.showModal();
    if (!pendingRemoval && dialog.open) dialog.close();
  }, [pendingRemoval]);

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

  const closeMemberView = () => {
    const dialog = memberViewDialogRef.current;
    if (dialog?.open) dialog.close();
    setViewingMember(null);
  };

  const editViewedMember = (member) => {
    closeMemberView();
    startEditing(member);
  };

  const requestMemberRemoval = (member) => {
    closeMemberView();
    setPendingRemoval(member);
  };

  const confirmMemberRemoval = () => {
    if (!pendingRemoval) return;

    if (editingId === pendingRemoval.id) closeForm();
    onDeleteMember(pendingRemoval.id);
    setPendingRemoval(null);
  };

  const updateAvatarColor = (member, avatarColor) => {
    setViewingMember({ ...member, avatarColor });
    onSaveMember({ avatarColor }, member.id);
  };

  return (
    <section className="members-page" aria-labelledby="members-heading">
      <header className="members-header">
        <div>
          <h1 id="members-heading">{memberTermsTitle}</h1>
          <p className="page-description">
            add {pluralizeTerm(memberTerm).toLowerCase()} to your{' '}
            {systemTerm.toLowerCase()}; customize them to your will
          </p>
        </div>
        <div className="members-header-actions">
          <span className="member-count">
            {members.length}{' '}
            {members.length === 1 ? memberTermTitle : memberTermsTitle}
          </span>
          <button
            className="button-primary"
            type="button"
            onClick={() => {
              resetForm();
              setIsFormOpen(true);
            }}
          >
            Add {memberTermTitle}
          </button>
        </div>
      </header>
      <div className="members-workspace">
        <dialog
          aria-labelledby="member-view-heading"
          className="member-dialog"
          onClose={() => setViewingMember(null)}
          ref={memberViewDialogRef}
        >
          {viewingMember && (
            <div className="member-view">
              <div className="member-view-header">
                <MemberAvatar
                  color={viewingMember.avatarColor}
                  name={viewingMember.name}
                />
                <div className="member-view-identity">
                  <h2 id="member-view-heading">{viewingMember.name}</h2>
                  {viewingMember.pronouns && (
                    <span className="member-pronouns">
                      {viewingMember.pronouns}
                    </span>
                  )}
                </div>
                <label className="member-color-picker">
                  <span>Avatar color</span>
                  <input
                    aria-label={`Change ${viewingMember.name}'s avatar color`}
                    onChange={(event) =>
                      updateAvatarColor(viewingMember, event.target.value)
                    }
                    type="color"
                    value={
                      viewingMember.avatarColor ||
                      getDefaultAvatarColor(viewingMember.name)
                    }
                  />
                </label>
              </div>
              {viewingMember.roles && (
                <section className="member-view-section">
                  <h3>{systemTermTitle} roles</h3>
                  <MemberRoleTags roles={viewingMember.roles} />
                </section>
              )}
              {viewingMember.details && (
                <section className="member-view-section">
                  <h3>Description</h3>
                  <MarkdownText
                    className="member-view-description"
                    content={viewingMember.details}
                  />
                </section>
              )}
              {!viewingMember.details && (
                <section className="member-view-section">
                  <h3>Description</h3>
                  <p className="member-view-description empty">
                    No description added.
                  </p>
                </section>
              )}
              <div className="member-view-actions member-actions">
                <button
                  className="button-primary"
                  onClick={() => editViewedMember(viewingMember)}
                  type="button"
                >
                  Edit
                </button>
                <button
                  className="button-secondary"
                  onClick={() => requestMemberRemoval(viewingMember)}
                  type="button"
                >
                  Remove
                </button>
                <button
                  className="button-secondary"
                  onClick={closeMemberView}
                  type="button"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </dialog>
        <dialog
          aria-labelledby="member-removal-heading"
          className="member-dialog"
          onClose={() => setPendingRemoval(null)}
          ref={memberRemovalDialogRef}
        >
          {pendingRemoval && (
            <div className="member-confirmation">
              <h2 id="member-removal-heading">Remove {pendingRemoval.name}?</h2>
              <p>
                This will permanently remove this {memberTerm.toLowerCase()}.
                This action cannot be undone.
              </p>
              <div className="member-actions">
                <button
                  className="button-primary"
                  onClick={confirmMemberRemoval}
                  type="button"
                >
                  Remove {memberTermTitle}
                </button>
                <button
                  autoFocus
                  className="button-secondary"
                  onClick={() => setPendingRemoval(null)}
                  type="button"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </dialog>
        <dialog
          aria-labelledby="member-form-heading"
          className="member-dialog"
          onClose={closeForm}
          ref={memberDialogRef}
        >
          <form className="member-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <h2 className="member-form-title" id="member-form-heading">
                {editingId == null
                  ? `Add a ${memberTermTitle}`
                  : `Edit ${memberTermTitle}`}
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
                placeholder={`Notes about this ${memberTermTitle}`}
                rows={2}
                value={form.details}
              />
              <small className="markdown-hint">
                Markdown formatting supported.
              </small>
            </label>
            {form.details.trim() && (
              <div className="markdown-preview">
                <span className="markdown-preview-label">Notes preview</span>
                <MarkdownText content={form.details} />
              </div>
            )}
            <label>
              {systemTermTitle} roles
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
                {editingId == null ? `Add ${memberTermTitle}` : 'Save changes'}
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
          <div className="member-size-control">
            <div className="member-size-heading">
              <label htmlFor="member-card-size">Cards per row</label>
              <output htmlFor="member-card-size">{cardColumns} per row</output>
            </div>
            <input
              aria-valuetext={`${cardColumns} ${
                cardColumns === 1 ? 'card' : 'cards'
              } per row`}
              id="member-card-size"
              max={MAX_MEMBER_COLUMNS}
              min="1"
              onChange={(event) => setCardColumns(Number(event.target.value))}
              step="1"
              style={{
                '--slider-progress': `${((cardColumns - 1) / (MAX_MEMBER_COLUMNS - 1)) * 100}%`,
              }}
              type="range"
              value={cardColumns}
            />
            <div aria-hidden="true" className="member-size-ticks">
              {Array.from({ length: MAX_MEMBER_COLUMNS }, (_, index) => (
                <span
                  className={index < cardColumns ? 'is-active' : ''}
                  key={index + 1}
                >
                  {index + 1}
                </span>
              ))}
            </div>
          </div>
          <div
            className="members-list"
            id="members-list"
            style={{ '--member-columns': cardColumns }}
          >
            {members.length ? (
              members.map((member) => (
                <Member
                  key={member.id}
                  name={member.name}
                  roles={member.roles}
                  pronouns={member.pronouns}
                  avatarColor={member.avatarColor}
                  onView={() => setViewingMember(member)}
                  term={memberTerm}
                />
              ))
            ) : (
              <p className="empty-state">
                no {pluralizeTerm(memberTerm).toLowerCase()}
              </p>
            )}
          </div>{' '}
          <br />
          <button
            className="button-primary"
            type="button"
            onClick={() => {
              //open archived members page here
              //make button full width and centered
            }}
          >
            Archived {pluralizeTerm(memberTerm).toLowerCase()}
          </button>
        </section>
      </div>
    </section>
  );
}
