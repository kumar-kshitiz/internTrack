'use client';

import { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import ApplicationCard from '@/components/ApplicationCard';
import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  const [applications, setApplications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async (query = '') => {
    try {
      setLoading(true);
      const url = query ? `/api/applications?q=${encodeURIComponent(query)}` : '/api/applications';
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setApplications(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchApplications(searchQuery);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Your Applications</h1>
          <p className={styles.subtitle}>Track and manage your internship journey</p>
        </div>
        
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <div className={styles.searchWrapper}>
            <FiSearch className={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search by company or role..." 
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button type="submit" className={styles.searchBtn}>Search</button>
        </form>
      </header>

      {loading ? (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
        </div>
      ) : applications.length > 0 ? (
        <div className={styles.grid}>
          {applications.map(app => (
            <ApplicationCard key={app._id} application={app} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={`${styles.emptyCard} glass-panel`}>
            <h2>No applications found</h2>
            <p>You haven't added any internships that match your search.</p>
            <Link href="/new" className={styles.addBtn}>
              Add Your First Application
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
