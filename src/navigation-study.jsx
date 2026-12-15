import { useIsMobile } from "./App";

const C = { ink: "#1a1a1a", muted: "#555", border: "#E4E2DA", purple: "#3d2f7a", lilac: "#EDE8FF", bg: "#FAFAF7" };

function Section({ title, children }) {
  return <section style={{ borderTop: "1px solid " + C.border, padding: "32px 0" }}>
    <h2 style={{ fontFamily: "Newsreader, Georgia, serif", fontWeight: 400, fontSize: 44, lineHeight: "56px", margin: "0 0 16px", color: C.ink }}>{title}</h2>{children}
  </section>;
}
function Copy({ children }) {
  return <p style={{ fontSize: 17, lineHeight: 1.7, color: C.muted, maxWidth: 720, margin: "0 0 16px" }}>{children}</p>;
}
function Diagram({ label, height, children }) {
  return <figure style={{ margin: "24px 0", background: "#fff", border: "1px solid " + C.border, borderRadius: 12, padding: 16 }}>
    <svg role="img" aria-label={label} viewBox={"0 0 340 " + height} style={{ width: "100%", maxWidth: 600, display: "block", margin: "auto", fontFamily: "sans-serif" }}>{children}</svg>
    <figcaption style={{ fontSize: 13, color: C.muted, textAlign: "center", marginTop: 12 }}>{label}</figcaption>
  </figure>;
}
const entities = ["Distributor", "Product", "Person"];
function LegacyFlow() {
  return <Diagram label="Three entity selections require three separate advanced searches." height={340}>
    <rect x="5" y="5" width="330" height="330" rx="8" fill={C.bg} stroke={C.border}/>
    <text x="17" y="24" fontSize="12" fontWeight="600">Create a Request</text>
    <text x="17" y="45" fontSize="9" fill={C.muted}>CURRENT ACTIVITY</text>
    <text x="194" y="45" fontSize="9" fill="#92400e">OUTSIDE CONTEXT</text>
    {entities.map((name,i)=> <g key={name} transform={"translate(0 "+(58+i*90)+")"}>
      <rect x="17" y="0" width="120" height="64" rx="5" fill="#fff" stroke={C.border}/>
      <text x="27" y="18" fontSize="11">{name}</text>
      <rect x="27" y="27" width="100" height="24" rx="3" fill={C.bg} stroke={C.border}/>
      <text x="34" y="43" fontSize="10" fill={C.muted}>Select…</text>
      <text x="108" y="43" fontSize="12">⋯</text>
      <path d="M137 20 H188 l-4 -4 M188 20 l-4 4 M188 48 H137 l4 -4 M137 48 l4 4" fill="none" stroke="#92400e"/>
      <text x="162" y="14" fontSize="8" textAnchor="middle" fill="#92400e">Open</text>
      <text x="162" y="59" fontSize="8" textAnchor="middle" fill="#92400e">Return</text>
      <rect x="189" y="0" width="134" height="64" rx="5" fill="#fff7ed" stroke="#d6a36c"/>
      <text x="256" y="17" fontSize="10" fontWeight="600" textAnchor="middle">Advanced search</text>
      <text x="201" y="32" fontSize="9">1. Define criteria</text><text x="201" y="44" fontSize="9">2. Search</text><text x="201" y="56" fontSize="9">3. Select entity</text>
    </g>)}
  </Diagram>;
}
function ApproachDiagram() {
  return <Diagram label="Three complementary interaction patterns preserve workflow continuity." height={220}>
    <rect x="45" y="5" width="250" height="42" rx="6" fill={C.bg} stroke={C.border}/>
    <text x="170" y="22" textAnchor="middle" fontSize="12" fontWeight="600">Navigation complexity</text>
    <text x="170" y="36" textAnchor="middle" fontSize="10" fill={C.muted}>Frequent context switching</text>
    <path d="M170 47 V67 H55 V87 M170 67 V87 M170 67 H285 V87" fill="none" stroke="#999"/>
    {[["Entity Cards","Search & select"],["Side Panels","Consult & explore"],["Tabs","Switch & resume"]].map(([title,desc],i)=><g key={title}>
      <rect x={3+i*115} y="87" width="104" height="58" rx="6" fill={C.lilac} stroke="#C4B8F0"/>
      <text x={55+i*115} y="110" fontSize="11" fontWeight="600" textAnchor="middle" fill={C.purple}>{title}</text>
      <text x={55+i*115} y="128" fontSize="9" textAnchor="middle" fill={C.purple}>{desc}</text>
    </g>)}
    <path d="M55 145 V165 H285 V145 M170 145 V181" fill="none" stroke="#999"/>
    <rect x="52" y="181" width="236" height="32" rx="6" fill={C.bg} stroke={C.border}/>
    <text x="170" y="201" fontSize="11" textAnchor="middle" fontWeight="600">Preserve workflow continuity</text>
  </Diagram>;
}
function ContextualFlow() {
  return <Diagram label="Simple searches stay within the activity; advanced search remains available." height={220}>
    <rect x="8" y="5" width="324" height="210" rx="6" fill={C.bg} stroke={C.border}/>
    <text x="20" y="24" fontSize="12" fontWeight="600">Create a Request</text>
    {entities.map((name,i)=><g key={name} transform={"translate(0 "+(38+i*56)+")"}>
      <text x="20" y="10" fontSize="10">{name}</text>
      <rect x="20" y="17" width="300" height="28" rx="4" fill="#fff" stroke="#C4B8F0"/>
      <text x="30" y="35" fontSize="10" fill={C.purple}>Search & select</text>
      <text x="310" y="35" textAnchor="end" fontSize="9" fill={C.muted}>Advanced search · Create</text>
    </g>)}
  </Diagram>;
}
function Decision({ title, decision, reasoning, children, video, alignment, outcome }) {
  return <article>
    <h3 style={{ fontSize: 25, color: C.purple, margin: "0 0 16px" }}>{title}</h3>
    <Copy><strong>Design decision. </strong>{decision}</Copy>
    <Copy><strong>Reasoning. </strong>{reasoning}</Copy>
    {children}
    {video && <video controls playsInline preload="none" aria-label={title+" demonstration"} style={{ width: "100%", borderRadius: 10, background: C.bg }} src={video}/>}
    {alignment && <Copy><strong>Stakeholder alignment. </strong>{alignment}</Copy>}
    {outcome && <Copy><strong>Outcome. </strong>{outcome}</Copy>}
  </article>;
}
function StudyTemplate({ title, intro, role, problem, approach, decisions, impact, reflection, setPage }) {
  const mobile = useIsMobile();
  return <main style={{ fontFamily: "Inter, sans-serif", maxWidth: 980, margin: "0 auto", padding: mobile ? "96px 24px 56px" : "112px 60px 80px", boxSizing: "border-box" }}>
    <button onClick={()=>setPage("home")} style={{ background:"none", border:0, padding:0, cursor:"pointer", color:C.muted, marginBottom:28 }}>← Back to work</button>
    <h1 style={{ fontFamily:"Newsreader, Georgia, serif", fontWeight:400, fontSize: mobile ? 40 : 72, lineHeight:1.1944, margin:"0 0 16px", letterSpacing:0 }}>{title}</h1>
    <Copy>{intro}</Copy>
    <Section title="My Role and Contribution"><Copy>{role}</Copy></Section>
    <Section title="The Problem">{problem}</Section>
    <Section title="My Approach">{approach}</Section>
    <Section title="Key Decisions and Design Solutions">{decisions.map(d=><Decision key={d.title} {...d}/>)}</Section>
    {impact && <Section title="Overall Impact">{impact}</Section>}
    {reflection && <Section title="Reflection">{reflection}</Section>}
  </main>;
}
export default function NavigationStudy({ setPage }) {
  return <StudyTemplate setPage={setPage} title="Improving Navigation"
    intro="Preserving the user's working context across complex insurance workflows."
    role="As a Product Designer, I owned key interaction decisions, combining user research, legacy analysis, pattern definition and stakeholder alignment."
    problem={<><Copy>User interviews revealed frequent interruptions when retrieving documents or related entities. My legacy audit exposed the same issue in everyday selections: choosing a distributor, a product and a person required three separate advanced searches.</Copy><LegacyFlow/></>}
    approach={<><Copy>I structured the challenge around three complementary needs: selecting entities, consulting related information and managing parallel activities.</Copy><ApproachDiagram/></>}
    decisions={[{ title:"Entity Cards", decision:"I introduced contextual search and selection, retaining advanced search and entity creation on demand.", reasoning:"The complexity of an interaction should match the complexity of the task. Simple searches should not require a dedicated interface.", children:<ContextualFlow/>, video:"https://res.cloudinary.com/diso2uvpx/video/upload/f_auto,q_auto/v1777473508/Entity_Cards_u9umbn.mp4", alignment:"Stakeholders welcomed the proposal, which moved directly into implementation.", outcome:"For three straightforward selections, required context switches decrease from three to zero. This is a workflow comparison, not measured user performance." }]}
  />;
}
