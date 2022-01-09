import Head from 'next/head'
import Image from 'next/image'
import styles from '../styles/Home.module.css'
import LpWelcome from "../components/LpWelcome"
import LpUpcoming from "../components/LpUpcoming"
import LpStayUpdated from "../components/LpStayUpdated"
import LpFeatured from '../components/LpFeatured'

export default function Home() {
  return (
    <div className={styles.container}>
      <div className="lp-cont">
            {/* <LpHeader /> */}
            <LpWelcome />
            <LpUpcoming />
            <LpFeatured />
            <LpStayUpdated />
        </div>
    </div>
  )
}
