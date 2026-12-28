import styles from './AgeLessAppsSection.module.css';

const apps = [
  { id: 'beautyperfect', label: 'SALONS & BEAUTY', name: 'BeautyPerfect', icon: '✧', text: 'Digitale Beratung, verständliche Visualisierung und gemeinsame Beauty-Planung für Studios und Salons.', status: 'Demo vorhanden · KI-Analyse in Entwicklung' },
  { id: 'daily', label: 'ALLTAG & ROUTINEN', name: 'AgeLess Daily', icon: '☼', text: 'Ein Tagesbegleiter für selbst gesetzte Routinen, persönliche Ziele und kleine Fortschritte.', status: 'App-Konzept · noch nicht live' },
  { id: 'food-ai', label: 'ESSEN & ORIENTIERUNG', name: 'Food AI', icon: '✦', text: 'Mahlzeiten dokumentieren, Zutaten verstehen und Informationen ohne Diät- oder Heilversprechen erhalten.', status: 'App-Konzept · noch nicht live' },
  { id: 'health-compass', label: 'WISSEN & WELLBEING', name: 'Health Compass', icon: '◇', text: 'Verlässliche Quellen finden, eigene Fragen sammeln und Wohlbefinden reflektieren – ohne medizinische Diagnose.', status: 'App-Konzept · noch nicht live' }
] as const;

/** Informative showcase: no unverified URLs, payment triggers or product claims. */
export default function AgeLessAppsSection() {
  return <section id="apps" className={styles.section} aria-labelledby="ageless-apps-heading">
    <div className={styles.heading}>
      <span className={styles.overline}>AGELESS APP-WELTEN</span>
      <h2 id="ageless-apps-heading">Vier Lösungen. Ein Markenerlebnis.</h2>
      <p>Digitale Begleiter und professionelle Beauty-Beratung – innerhalb derselben AgeLess-Markenwelt.</p>
    </div>
    <div className={styles.grid}>
      {apps.map(app => <article className={styles.card} key={app.id}>
        <div className={styles.art} aria-hidden="true"><span>{app.icon}</span></div>
        <div className={styles.content}>
          <span className={styles.kicker}>{app.label}</span>
          <h3>{app.name}</h3>
          <p>{app.text}</p>
          <small className={styles.status}>{app.status}</small>
          <div className={styles.foot}>Mehr erfahren <span aria-hidden="true">↗</span></div>
        </div>
      </article>)}
    </div>
    <p className={styles.note}>App-Verfügbarkeit und Lizenzangebote erst nach technischer, rechtlicher und kommerzieller Freigabe. Kein Checkout oder Abo wird hier ausgelöst.</p>
  </section>;
}
