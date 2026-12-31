import { BadgeCheck, CodeXml, FileCheck2, UserRoundCheck, Video } from 'lucide-react';
import facadeDay from '../../assets/hero/facade-day.webp';
import facadeNight from '../../assets/hero/facade-night.webp';
import lobbyPhoto from '../../assets/hero/lobby.webp';
import student from '../../assets/student.webp';
import { useTheme } from '../../context/ThemeContext';
import { JOURNEY_PROFILES } from '../../data/journeyProfiles';
import { LogoImage } from '../Logo';

// Live classes, real projects, one mentor and the offer letter: the four promises in the text.
const TILES = [Video, CodeXml, UserRoundCheck, FileCheck2];

/** The moving scene behind the journey text: the SkillFort building, its doors and the people who go through them. */
export default function JourneyScene({ lit, onLight, onChoosePath }: { lit: string | null; onLight: (id: string | null) => void; onChoosePath: (id: string) => void }) {
  const { theme } = useTheme();
  const facade = { backgroundImage: `url("${theme === 'dark' ? facadeNight : facadeDay}")` };
  const photo = { backgroundImage: `url("${lobbyPhoto}")` };
  const lobby = <div className="tower__lobby" style={photo} />;

  return (
    <div className="story" role="img" aria-label="Five people with different starting points walk into the SkillFort building and come out as a team of IT professionals.">
      <div className="story__sky" />
      <div className="story__halo" data-scroll />
      <div className="story__skyline story__skyline--far" data-scroll>{[1, 2, 3, 4, 5, 6].map((block) => <i key={block} style={facade} />)}</div>
      <div className="story__skyline" data-scroll>{[1, 2, 3, 4].map((block) => <i key={block} style={facade} />)}</div>
      <div className="story__world">
        <div className="story__zoom" data-scroll>
          <div className="tower" data-scroll>
            <div className="tower__face tower__face--side" style={facade}>{lobby}</div>
            <div className="tower__face tower__face--side tower__face--right" style={facade}>{lobby}</div>
            <div className="tower__face tower__face--front" style={facade}>
              {lobby}
              <div className="tower__sheen" />
              <div className="tower__sign"><LogoImage on="dark" /></div>
              <div className="door">
                <div className="door__inside" style={photo} />
                <div className="door__leaf" />
                <div className="door__leaf" />
              </div>
            </div>
            <div className="tower__canopy" />
          </div>
        </div>
      </div>
      <div className="balcony">
        <div className="balcony__glass" />
      </div>
      <div className="story__tiles" data-scroll>
        {TILES.map((Icon, index) => <span key={index} className="tile"><i><Icon size={24} aria-hidden="true" /></i></span>)}
      </div>
      {JOURNEY_PROFILES.map(({ id, label, before, after }) => (
        // Clicking a person is a shortcut for the mouse. The same choice is a real button in the bar below.
        <div key={id} className="person" data-lit={lit === id} onClick={() => onChoosePath(id)} onPointerEnter={() => onLight(id)} onPointerLeave={() => onLight(null)}>
          <div className="person__body">
            <img className="person__before" src={before} alt="" width={720} height={720} loading="lazy" />
            <img className="person__after" src={after} alt="" width={720} height={720} loading="lazy" />
          </div>
          <span className="person__tag">
            <span className="person__from">{label}</span>
            <span className="person__to"><BadgeCheck size={16} aria-hidden="true" /> IT Professional</span>
          </span>
        </div>
      ))}
      <img className="story__student" src={student} alt="" width={880} height={1000} loading="lazy" />
      <div className="burst" />
    </div>
  );
}
