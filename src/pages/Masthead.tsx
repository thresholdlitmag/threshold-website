import MemberPhoto from "../components/MemberPhoto";
import { TEAM } from "../data/team";

export default function Masthead() {
  return (
    <div className="page container">
      <span className="kicker">The People Behind the Pages</span>
      <h1 className="page-title">Masthead</h1>
      <p className="lede">
        Meet the directors of <i>Threshold</i>.
      </p>

      <hr className="rule-double" />

      <section className="team-grid">
        {TEAM.map((member) => (
          <div className="member" key={member.name}>
            <MemberPhoto name={member.name} src={member.image} />
            <h3>{member.name}</h3>
            <p className="role">{member.role}</p>
            <p>{member.grade}</p>
          </div>
        ))}
      </section>

      <blockquote className="pullquote">
        “I am out with lanterns looking for myself.”
        <cite>— Emily Dickinson</cite>
      </blockquote>
    </div>
  );
}
