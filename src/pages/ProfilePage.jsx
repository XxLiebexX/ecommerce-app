import { useState } from 'react'
import { useShop } from '../context/ShopContext'
import './ProfilePage.css'

export default function ProfilePage() {
  const { profile, setProfile, cart, wishlist } = useShop()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(profile)

  function handleChange(e) { setForm(prev => ({ ...prev, [e.target.name]: e.target.value })) }

  function handleSave() {
    setProfile(form)
    setEditing(false)
  }

  return (
    <div className="profile-page">
      <div className="page-header">
        <h2 className="page-title">Profile</h2>
      </div>

      <div className="profile-layout">
        <div className="profile-card">
          <div className="avatar-wrap">
            <div className="avatar">{profile.avatar}</div>
          </div>

          {!editing ? (
            <>
              <div className="profile-name">{profile.name}</div>
              <div className="profile-email">{profile.email}</div>

              <div className="profile-stats">
                <div className="pstat">
                  <div className="pstat-val">{cart.length}</div>
                  <div className="pstat-label">In Cart</div>
                </div>
                <div className="pstat-divider" />
                <div className="pstat">
                  <div className="pstat-val">{wishlist.length}</div>
                  <div className="pstat-label">Wishlisted</div>
                </div>
                <div className="pstat-divider" />
                <div className="pstat">
                  <div className="pstat-val">0</div>
                  <div className="pstat-label">Orders</div>
                </div>
              </div>

              <div className="profile-details">
                <div className="detail-row">
                  <span className="detail-label">Phone</span>
                  <span className="detail-val">{profile.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Address</span>
                  <span className="detail-val">{profile.address}</span>
                </div>
              </div>

              <button className="edit-btn" onClick={() => { setForm(profile); setEditing(true) }}>
                Edit Profile
              </button>
            </>
          ) : (
            <div className="edit-form">
              <div className="edit-title">Edit Profile</div>
              {[
                { name: 'name',    label: 'Full Name',    type: 'text' },
                { name: 'email',   label: 'Email',        type: 'text' },
                { name: 'phone',   label: 'Phone',        type: 'text' },
                { name: 'address', label: 'Address',      type: 'text' },
              ].map(f => (
                <div className="field" key={f.name}>
                  <label className="field-label">{f.label}</label>
                  <input
                    type={f.type}
                    name={f.name}
                    value={form[f.name]}
                    onChange={handleChange}
                  />
                </div>
              ))}
              <div className="edit-actions">
                <button className="save-btn" onClick={handleSave}>Save Changes</button>
                <button className="cancel-btn" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </div>
          )}
        </div>

        <div className="profile-right">
          <div className="info-card">
            <div className="info-card-title">Account Details</div>
            <div className="info-row"><span>Member since</span><span>2025</span></div>
            <div className="info-row"><span>Account type</span><span>Standard</span></div>
            <div className="info-row"><span>Newsletter</span><span className="green">Subscribed</span></div>
          </div>
          <div className="info-card">
            <div className="info-card-title">Preferences</div>
            <div className="info-row"><span>Currency</span><span>INR (₹)</span></div>
            <div className="info-row"><span>Language</span><span>English</span></div>
            <div className="info-row"><span>Notifications</span><span className="green">On</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}