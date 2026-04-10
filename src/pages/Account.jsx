function Account() {
  return (
    <div className="space-y-6">
      <div className="mobile-header">
        <h1 className="page-title font-semibold text-slate-100">Account Settings</h1>
        <p className="text-sm leading-7 text-slate-400">Manage your profile details and preferences in one beautiful place.</p>
      </div>

      <div className="profile-card">
        <div className="flex items-center gap-4">
          <img
            className="avatar"
            src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=140&q=80"
            alt="Profile"
          />
          <div className="meta-item">
            <strong>Marry Doe</strong>
            <span>marrydoe@mail.com</span>
          </div>
        </div>

        <div className="meta-row">
          <div className="meta-item">
            <span>Company</span>
            <strong>PopX Agency</strong>
          </div>
          <div className="meta-item">
            <span>Status</span>
            <strong>Agency User</strong>
          </div>
        </div>

        <p className="text-sm leading-7 text-slate-300">
          This is your PopX account panel where you can view your profile details and confirm that your information is ready for the next campaign. Customize your workflow later with agency-specific tools and settings.
        </p>
      </div>
    </div>
  );
}

export default Account;
