import { BadgeCheck } from 'lucide-react';
import facadeDay from '../../assets/hero/facade-day.webp';
import facadeNight from '../../assets/hero/facade-night.webp';
import lobbyPhoto from '../../assets/hero/lobby.webp';
import student from '../../assets/student.webp';
import { useTheme } from '../../context/ThemeContext';
import { JOURNEY_PROFILES } from '../../data/journeyProfiles';
import { LogoImage } from '../Logo';

/** The moving scene behind the journey text: the walk, the gate and the SkillFort tower. */
export default function JourneyScene() {
  const { theme } = useTheme();
  const facade = { backgroundImage: `url("${theme === 'dark' ? facadeNight : facadeDay}")` };
  const lobby = <div className="tower__lobby" style={{ backgroundImage: `url("${lobbyPhoto}")` }} />;

  return (
    <div className="story" role="img" aria-label="Five people with different starting points walk through the SkillFort gate and join a team of IT professionals in front of the SkillFort building.">
      <div className="story__sky" />
      <div className="story__skyline">{[1, 2, 3, 4].map((block) => <i key={block} style={facade} />)}</div>
      <div className="story__world">
        <div className="tower">
          <div className="tower__face tower__face--side" style={facade}>{lobby}</div>
          <div className="tower__face tower__face--front" style={facade}>
            {lobby}
            <div className="tower__sheen" />
            <div className="tower__sign"><LogoImage on="dark" /></div>
          </div>
        </div>
      </div>
      <div className="gate gate--back"><div className="gate__frame" /></div>
      <img className="story__student" src={student} alt="" width={880} height={1000} loading="lazy" />
      {JOURNEY_PROFILES.map(({ id, label, before, after }, index) => (
        <div key={id} className="person" style={{ zIndex: index < 3 ? 3 : 5 }}>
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
      <div className="gate gate--front">
        <div className="gate__frame" />
        <div className="gate__light" />
      </div>
    </div>
  );
}
