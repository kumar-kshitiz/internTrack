'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { use } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiEdit2, FiTrash2, FiSave, FiBriefcase, FiMonitor, FiClock } from 'react-icons/fi';
import styles from './page.module.css';

export default function ApplicationDetails({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const router = useRouter();
  
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchApplication();
  }, [id]);

  const fetchApplication = async () => {
    try {
      const res = await fetch(`/api/applications/${id}`);
      const data = await res.json();
      if (data.success) {
        setApplication(data.data);
        setFormData(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch application:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setApplication(data.data);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Failed to update:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this application?')) {
      try {
        const res = await fetch(`/api/applications/${id}`, {
          method: 'DELETE',
        });
        const data = await res.json();
        if (data.success) {
          router.push('/');
        }
      } catch (error) {
        console.error('Failed to delete:', error);
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Application not found.</div>
      </div>
    );
  }

  const formattedDate = new Date(application.dateApplied).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backLink}>
        <FiArrowLeft /> Back to Dashboard
      </Link>

      <div className={`${styles.card} glass-panel`}>
        <div className={styles.header}>
          <div>
            {isEditing ? (
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className={styles.editInputTitle}
              />
            ) : (
              <h1 className={styles.title}>{application.companyName}</h1>
            )}
          </div>
          
          <div className={styles.actions}>
            {isEditing ? (
              <button onClick={handleUpdate} disabled={saving} className={styles.saveBtn}>
                <FiSave /> {saving ? 'Saving...' : 'Save'}
              </button>
            ) : (
              <button onClick={() => setIsEditing(true)} className={styles.editBtn}>
                <FiEdit2 /> Edit
              </button>
            )}
            <button onClick={handleDelete} className={styles.deleteBtn}>
              <FiTrash2 /> Delete
            </button>
          </div>
        </div>

        <div className={styles.metaInfo}>
          <div className={styles.metaItem}>
            <FiBriefcase className={styles.metaIcon} />
            {isEditing ? (
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={styles.editInput}
              />
            ) : (
              <span>{application.role}</span>
            )}
          </div>
          
          <div className={styles.metaItem}>
            <FiMonitor className={styles.metaIcon} />
            {isEditing ? (
              <input
                type="text"
                name="platform"
                value={formData.platform}
                onChange={handleChange}
                className={styles.editInput}
              />
            ) : (
              <span>{application.platform}</span>
            )}
          </div>

          <div className={styles.metaItem}>
            <FiClock className={styles.metaIcon} />
            <span>{formattedDate}</span>
          </div>

          <div className={styles.metaItem}>
            <span className={styles.statusLabel}>Status:</span>
            {isEditing ? (
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={styles.editSelect}
              >
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            ) : (
              <span className={`${styles.statusBadge} ${styles[`status${application.status}`]}`}>
                {application.status}
              </span>
            )}
          </div>
        </div>

        <div className={styles.jdSection}>
          <h2>Job Description</h2>
          {isEditing ? (
            <textarea
              name="jobDescription"
              value={formData.jobDescription}
              onChange={handleChange}
              className={styles.editTextarea}
              rows={15}
            />
          ) : (
            <div className={styles.jdContent}>
              {application.jobDescription.split('\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
