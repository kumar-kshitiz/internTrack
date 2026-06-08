import Link from 'next/link';
import { FiClock, FiBriefcase, FiMonitor } from 'react-icons/fi';
import styles from './ApplicationCard.module.css';

export default function ApplicationCard({ application }) {
  const { _id, companyName, role, platform, status, dateApplied } = application;
  
  const formattedDate = new Date(dateApplied).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return styles.statusApplied;
      case 'Interviewing': return styles.statusInterviewing;
      case 'Rejected': return styles.statusRejected;
      case 'Offer': return styles.statusOffer;
      default: return styles.statusApplied;
    }
  };

  return (
    <Link href={`/application/${_id}`} className={styles.cardWrapper}>
      <div className={`${styles.card} glass-panel`}>
        <div className={styles.header}>
          <h3 className={styles.companyName}>{companyName}</h3>
          <span className={`${styles.statusBadge} ${getStatusColor(status)}`}>
            {status}
          </span>
        </div>
        
        <div className={styles.details}>
          <div className={styles.detailItem}>
            <FiBriefcase className={styles.icon} />
            <span>{role}</span>
          </div>
          <div className={styles.detailItem}>
            <FiMonitor className={styles.icon} />
            <span>{platform}</span>
          </div>
          <div className={styles.detailItem}>
            <FiClock className={styles.icon} />
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
