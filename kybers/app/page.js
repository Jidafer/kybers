
import { sequelize, Team, Player } from '../models';
import styles from './page.module.css';

export default async function Home() {
  await sequelize.sync();

  const teams = await Team.findAll({
    include: [{ model: Player, as: 'players' }],
    order: [['id', 'ASC']],
  });
  const totalPlayers = teams.reduce(
    (total, team) => total + team.players.length,
    0
  );

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <a href="/" className={styles.logo}>KYBER<span>S</span></a>
        <nav className={styles.nav}>
          <a href="#teams">Команды</a>
          <a href="#about">О платформе</a>
        </nav>
        <div className={styles.status}>
          <span className={styles.statusDot}></span>
          DATABASE ONLINE
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>ESPORTS DATABASE / 2026</p>
          <h1>THE NEXT<br /><span>GENERATION</span></h1>
          <p className={styles.description}>
            Платформа для изучения киберспортивных команд,
            их составов и игроков.
          </p>
          <a href="#teams" className={styles.heroButton}>Исследовать команды ↘</a>
        </div>
        <div className={styles.heroDecoration}>
          <div className={styles.circle}></div>
          <div className={styles.cross}>＋</div>
          <div className={styles.verticalText}>COMPETE. IMPROVE. WIN.</div>
        </div>
      </section>

      <section className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statNumber}>{teams.length.toString().padStart(2, '0')}</span>
          <span className={styles.statLabel}>КОМАНДЫ</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNumber}>{totalPlayers.toString().padStart(2, '0')}</span>
          <span className={styles.statLabel}>ИГРОКИ</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNumber}>03</span>
          <span className={styles.statLabel}>ДИСЦИПЛИНЫ</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNumber}>01:N</span>
          <span className={styles.statLabel}>ТИП СВЯЗИ</span>
        </div>
      </section>

      <section className={styles.teamsSection} id="teams">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>DATABASE / TEAMS</p>
            <h2>НАШИ <span>КОМАНДЫ</span></h2>
          </div>
          <p className={styles.sectionNote}>Данные загружаются напрямую из базы SQLite</p>
        </div>

        <div className={styles.teamGrid}>
          {teams.map((team, index) => (
            <article className={styles.teamCard} key={team.id}>
              <div className={styles.cardTop}>
                <span className={styles.teamIndex}>0{index + 1}</span>
                <span className={styles.gameTag}>{team.game}</span>
              </div>
              <h3>{team.name}</h3>
              <p className={styles.region}>{team.region}</p>
              <div className={styles.rosterHeading}>
                <span>СОСТАВ КОМАНДЫ</span>
                <span>{team.players.length} PLAYERS</span>
              </div>
              <div className={styles.playerList}>
                {team.players.length === 0 ? (
                  <p className={styles.region}>Состав пока не добавлен</p>
                ) : team.players.map(player => (
                  <div className={styles.player} key={player.id}>
                    <div>
                      <strong>{player.nickname}</strong>
                      <span>{player.name}</span>
                    </div>
                    <div className={styles.playerMeta}>
                      <span>{player.role}</span>
                      <span>{player.country}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.about} id="about">
        <p className={styles.eyebrow}>ABOUT KYBERS</p>
        <h2>ONE TEAM.<br /><span>ONE GOAL.</span></h2>
        <p>
          KyberS — учебный проект, демонстрирующий работу реляционной
          базы данных, моделей Sequelize и связи «один ко многим».
        </p>
      </section>

      <footer className={styles.footer}>
        <a href="/" className={styles.logo}>KYBER<span>S</span></a>
        <span>© 2026 KYBERS / ESPORTS DATABASE</span>
        <span>BUILT WITH NEXT.JS + SEQUELIZE</span>
      </footer>
    </main>
  );
}
