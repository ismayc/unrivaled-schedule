import { ROSTERS } from '../data/rosters.js'
import { TEAM_BY_ABBR } from '../data/teams.js'
import TeamLogo from './TeamLogo.jsx'

// The two clubs' current rosters for a game not yet played, or null. A played game has
// its box score instead (who actually played), and a forfeit has no players to show.
export function rostersFor(game) {
  if (game.score || game.forfeit) return null
  const away = ROSTERS[game.away]
  const home = ROSTERS[game.home]
  return away && home ? { away, home } : null
}

// The site's position letters, spelled out for the hover title. The scraper accepts
// only these four letters (parseRoster), so every one has a word.
const POSITIONS = { G: 'Guard', F: 'Forward', W: 'Wing', C: 'Center' }
const posTitle = (pos) => pos.split('-').map((x) => POSITIONS[x]).join('-')

function Club({ abbr, roster }) {
  const team = TEAM_BY_ABBR[abbr]
  return (
    <div className="rs-club">
      <div className="rs-head">
        <TeamLogo abbr={abbr} size={18} />
        <strong>{team.name}</strong>
      </div>
      <ul className="rs-list">
        {roster.players.map((p) => (
          <li key={p.id} className="rs-player">
            <span className="rs-name">{p.name}</span>
            <span className="rs-meta" title={posTitle(p.pos)}>{[p.pos, p.ht].filter(Boolean).join(' · ')}</span>
          </li>
        ))}
      </ul>
      {roster.coach && <p className="rs-coach">Coach {roster.coach}</p>}
    </div>
  )
}

// Away on the left, home on the right, the order the card prints the clubs in.
export default function Rosters({ game, rosters, id }) {
  return (
    <div className="rosters" id={id}>
      <Club abbr={game.away} roster={rosters.away} />
      <Club abbr={game.home} roster={rosters.home} />
    </div>
  )
}
