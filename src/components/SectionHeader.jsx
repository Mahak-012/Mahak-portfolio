/* ═══ SectionHeader — shared kicker + title + optional subtitle ═══
   Har section ke upar wala chhota label + bada heading isi se aata
   hai taake saare sections ka header ek jaisa rahe. */

export default function SectionHeader({ kicker, title, sub }) {
  return (
    <>
      <p className="section__kicker">{kicker}</p>
      <h2 className="section__title">{title}</h2>
      {sub && <p className="section__sub">{sub}</p>}
    </>
  );
}
