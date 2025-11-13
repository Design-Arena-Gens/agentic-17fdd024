import styles from "./page.module.css";

const greetings = ["Hello", "Hola", "Bonjour", "Ciao", "Hallo", "Olá", "Namaste", "Konnichiwa"];

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <span className={styles.badge}>Greetings</span>
        <h1 className={styles.title}>Say hellos, spread smiles.</h1>
        <p className={styles.subtitle}>
          A minimal landing page that sparkles with friendly salutations in a gradient flourish.
        </p>
      </header>
      <section className={styles.cards}>
        {greetings.map((greeting) => (
          <article key={greeting} className={styles.card}>
            <span>{greeting}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
