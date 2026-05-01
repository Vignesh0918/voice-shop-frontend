import styles from './Spinner.module.css';

export default function Spinner({ size = 'md', fullPage = false, text = '' }) {
  const containerClasses = [
    styles.spinnerContainer,
    fullPage && styles.fullPage,
  ].filter(Boolean).join(' ');

  const spinnerClasses = [
    styles.spinner,
    styles[size],
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <div className={spinnerClasses}></div>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
}
