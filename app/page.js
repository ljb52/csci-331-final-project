import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
    return (
        <main className={styles.home}>
            <h1>Bike Builder</h1>
            <Link href="/builder" className={styles.buildLink}>
                Build My Bike
            </Link>
        </main>
    );
}