import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BarChart3, BookOpen, BriefcaseBusiness,
  Building2, Check, CircleDollarSign, Compass, Fingerprint, Globe2, Handshake,
  Layers3, Search, ShieldCheck, Sparkles, Target, TrendingUp, Users, Wallet, Zap
} from 'lucide-react';

const pillars = [
  { icon: Fingerprint, n: '01', title: 'Your Growth Passport', desc: 'Satu profil profesional untuk menunjukkan siapa dirimu, apa yang bisa kamu kerjakan, dan bukti perkembanganmu.', tags: ['Professional identity', 'Portfolio & proof of work', 'Growth record'] },
  { icon: Compass, n: '02', title: 'Opportunity Discovery', desc: 'Temukan campaign, brand, dan peluang kolaborasi yang lebih sesuai dengan niche dan kemampuanmu.', tags: ['Campaign discovery', 'Opportunity matching', 'Partner connections'] },
  { icon: BarChart3, n: '03', title: 'Performance Intelligence', desc: 'Bangun pemahaman tentang performa, aktivitas, dan perkembangan bisnis affiliate-mu.', tags: ['Performance overview', 'Income tracking concept', 'Growth insights'] },
  { icon: Handshake, n: '04', title: 'Business Connections', desc: 'Bangun hubungan profesional dengan brand, creator, agency, network, dan partner lainnya.', tags: ['Creator network', 'Brand connections', 'Collaboration'] },
  { icon: BookOpen, n: '05', title: 'Learn & Level Up', desc: 'Tingkatkan kemampuan melalui materi, mentor, learning path, dan komunitas praktisi.', tags: ['Learning paths', 'Mentorship', 'Skill development'] },
  { icon: BriefcaseBusiness, n: '06', title: 'Business Toolkit', desc: 'Kelola aktivitas dan layanan pendukung agar pekerjaan affiliate berkembang menjadi bisnis.', tags: ['Business workspace', 'Professional services', 'Team workflows'] }
];

const audiences = [
  { slug: 'affiliates', icon: TrendingUp, title: 'Affiliators', hook: 'Turn links into a real business.', desc: 'Jangan hanya mengumpulkan link. Bangun identitas, portofolio, rekam jejak, dan akses peluang yang lebih luas.' },
  { slug: 'creators', icon: Sparkles, title: 'Creators', hook: 'Make your influence discoverable.', desc: 'Tunjukkan niche, kualitas konten, audience, dan hasil kerja agar brand lebih mudah menemukanmu.' },
  { slug: 'brands', icon: Building2, title: 'Brands', hook: 'Find partners beyond follower counts.', desc: 'Temukan partner berdasarkan relevansi, kapabilitas, portofolio, dan tujuan campaign.' },
  { slug: 'agencies', icon: BriefcaseBusiness, title: 'Agencies', hook: 'Run partnerships with more clarity.', desc: 'Kelola talent, campaign, relasi klien, dan proses kerja dalam ekosistem yang terhubung.' },
  { slug: 'networks', icon: Globe2, title: 'Networks', hook: 'Connect a wider affiliate ecosystem.', desc: 'Bangun jaringan advertiser, publisher, partner, dan peluang dalam satu operating layer.' },
  { slug: 'educators', icon: BookOpen, title: 'Educators & Experts', hook: 'Turn expertise into opportunity.', desc: 'Bangun kredibilitas, bagikan keahlian, dan hubungkan pengetahuan dengan kebutuhan pasar.' }
];

const sampleCampaigns = [
  { brand: 'NOVA Beauty', title: 'Beauty & Skincare Creator', category: 'Beauty', reward: 'Commission-based', type: 'Affiliate', fit: 'Creator / Affiliator' },
  { brand: 'Urban Living', title: 'Home & Lifestyle Partner', category: 'Lifestyle', reward: 'Product + commission', type: 'Collaboration', fit: 'Creator' },
  { brand: 'Kopi Kawan', title: 'Local Brand Growth Campaign', category: 'Food & Beverage', reward: 'Campaign fee', type: 'Paid campaign', fit: 'Creator / Affiliator' },
  { brand: 'FitNation', title: 'Wellness Affiliate Program', category: 'Health & Fitness', reward: 'Performance-based', type: 'Affiliate', fit: 'Affiliator' }
];

const sampleCreators = [
  { name: 'Alya Putri', niche: 'Beauty & Lifestyle', audience: '45K+', tag: 'Beauty specialist', initials: 'AP' },
  { name: 'Dimas Pratama', niche: 'Tech & Gadgets', audience: '28K+', tag: 'Tech reviewer', initials: 'DP' },
  { name: 'Nadia Rahman', niche: 'Food & Travel', audience: '62K+', tag: 'Lifestyle storyteller', initials: 'NR' },
  { name: 'Raka Wijaya', niche: 'Fitness & Wellness', audience: '31K+', tag: 'Wellness creator', initials: 'RW' }
];

function Eyebrow({ children }) { return <div className="ap-eyebrow"><span/> {children}</div>; }
function Button({ to = '/register', children, outline = false }) {
  return <Link className={`ap-button ${outline ? 'ap-button-outline' : ''}`} to={to}>{children}<ArrowUpRight size={17}/></Link>;
}
function SectionHeading({ eyebrow, title, desc, center = false }) {
  return <div className={`ap-section-heading ${center ? 'ap-center' : ''}`}>
    <Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{desc && <p>{desc}</p>}
  </div>;
}

function Home() {
  return <>
    <section className="ap-hero">
      <div className="ap-hero-glow"/>
      <div className="ap-container ap-hero-grid">
        <div className="ap-hero-copy">
          <div className="ap-launch"><span/> THE NEW IDENTITY FOR THE AFFILIATE ECONOMY</div>
          <h1>Your influence<br/>deserves a <em>Passport.</em></h1>
          <p className="ap-hero-lead">Bukan sekadar tempat mencari campaign. Bangun identitas profesional, buktikan kemampuanmu, temukan peluang, dan kembangkan bisnis affiliate dalam satu ekosistem.</p>
          <div className="ap-hero-actions">
            <Button>Get your Passport <ArrowRight size={17}/></Button>
            <Button to="/workspace" outline>Explore the platform</Button>
          </div>
          <div className="ap-hero-note"><ShieldCheck size={17}/> One professional identity. More ways to grow.</div>
        </div>
        <div className="ap-passport-stage">
          <div className="ap-stage-orbit ap-orbit-one"/><div className="ap-stage-orbit ap-orbit-two"/>
          <div className="ap-passport-card">
            <div className="ap-passport-top"><span><Fingerprint size={19}/> AFFILIATOR PASSPORT</span><span className="ap-passport-chip">DIGITAL ID</span></div>
            <div className="ap-passport-avatar">AP</div>
            <small className="ap-passport-label">YOUR PROFESSIONAL IDENTITY</small>
            <h3>Alexandra Putri</h3>
            <p>Creator · Beauty · Lifestyle</p>
            <div className="ap-passport-line"/>
            <div className="ap-passport-stats"><div><b>12</b><small>Portfolio</small></div><div><b>08</b><small>Skills</small></div><div><b>04</b><small>Categories</small></div></div>
            <div className="ap-passport-bottom"><span><BadgeCheck size={15}/> PROFILE PREVIEW</span><span>AP-2026-001</span></div>
          </div>
          <div className="ap-float-card ap-float-top"><span><Sparkles size={17}/></span><div><b>More discoverable</b><small>Show what you can do</small></div></div>
          <div className="ap-float-card ap-float-bottom"><span><Target size={17}/></span><div><b>Better opportunities</b><small>Match your next move</small></div></div>
        </div>
      </div>
      <div className="ap-container ap-hero-foot"><span>ONE PASSPORT. MANY POSSIBILITIES.</span><div>IDENTITY <i/> OPPORTUNITY <i/> PERFORMANCE <i/> CONNECTION <i/> GROWTH</div></div>
    </section>

    <section className="ap-proof-strip"><div className="ap-container ap-proof-inner"><span>BUILT FOR THE PEOPLE BEHIND THE GROWTH</span><div>Affiliators <i/> Creators <i/> Brands <i/> Agencies <i/> Networks <i/> Educators</div></div></section>

    <section className="ap-section ap-white">
      <div className="ap-container">
        <SectionHeading eyebrow="THE SHIFT" title={<>Stop being just another name<br/>in someone else's campaign list.</>} desc="Di ekonomi creator dan affiliate, kemampuan saja tidak cukup. Orang perlu bisa menemukanmu, memahami kualitasmu, dan percaya pada hasil kerjamu."/>
        <div className="ap-contrast-grid">
          <article className="ap-contrast ap-muted"><span className="ap-contrast-label">WITHOUT A PASSPORT</span><h3>Scattered presence.</h3><ul><li><span>×</span> Portfolio tersebar di banyak tempat</li><li><span>×</span> Sulit menunjukkan rekam jejak</li><li><span>×</span> Peluang bergantung pada koneksi</li><li><span>×</span> Perkembangan bisnis sulit dipetakan</li></ul></article>
          <article className="ap-contrast ap-highlight"><span className="ap-contrast-label">WITH AFFILIATOR PASSPORT</span><h3>A professional growth identity.</h3><ul><li><Check/> Satu profil untuk menunjukkan kemampuan</li><li><Check/> Portofolio dan reputasi yang terstruktur</li><li><Check/> Akses ke ekosistem peluang dan partner</li><li><Check/> Ruang untuk mengembangkan bisnis</li></ul><span className="ap-highlight-stamp"><Fingerprint size={18}/> YOUR PASSPORT</span></article>
        </div>
      </div>
    </section>

    <section className="ap-section ap-dark">
      <div className="ap-container">
        <SectionHeading eyebrow="YOUR PASSPORT OPENS THE NEXT DOOR" title={<>Your influence is an asset.<br/><span>Make it visible.</span></>} desc="Bangun aset profesional yang terus bisa kamu kembangkan, bukan hanya mengejar satu campaign lalu mulai dari nol lagi." center/>
        <div className="ap-pillar-grid">{pillars.map(({icon:Icon,n,title,desc,tags})=><article className="ap-pillar" key={n}><div className="ap-pillar-top"><span>{n}</span><Icon size={23}/></div><h3>{title}</h3><p>{desc}</p><div className="ap-tags">{tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
      </div>
    </section>

    <section className="ap-section ap-white">
      <div className="ap-container">
        <SectionHeading eyebrow="ONE ECOSYSTEM, EVERY SIDE OF GROWTH" title="There's a place for your ambition here." desc="Affiliator Passport menghubungkan orang-orang yang menciptakan, mengelola, dan mengembangkan bisnis berbasis partnership." center/>
        <div className="ap-audience-grid">{audiences.map(({icon:Icon,slug,title,hook,desc})=><Link to={`/solutions/${slug}`} className="ap-audience" key={slug}><span className="ap-audience-icon"><Icon size={22}/></span><small>FOR {title.toUpperCase()}</small><h3>{hook}</h3><p>{desc}</p><b>Explore your space <ArrowUpRight size={15}/></b></Link>)}</div>
      </div>
    </section>

    <section className="ap-section ap-soft">
      <div className="ap-container ap-two-col">
        <div><SectionHeading eyebrow="HOW IT WORKS" title={<>From profile<br/>to possibilities.</>} desc="Mulai dari membangun identitas. Lalu tunjukkan kemampuan, temukan partner, dan kembangkan peluang secara bertahap."/></div>
        <div className="ap-steps">
          {[[Fingerprint,'01','Create your Passport','Bangun profil, niche, skill, dan portofolio.'],[BadgeCheck,'02','Show your proof','Tampilkan pengalaman, karya, dan perkembanganmu.'],[Compass,'03','Discover opportunities','Jelajahi campaign dan koneksi yang relevan.'],[TrendingUp,'04','Grow your business','Bangun hubungan dan kembangkan performa.']].map(([Icon,n,title,desc])=><div className="ap-step" key={n}><span className="ap-step-icon"><Icon size={20}/></span><div><small>STEP {n}</small><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={17}/></div>)}
        </div>
      </div>
    </section>

    <section className="ap-section ap-cta-section"><div className="ap-container ap-cta"><div><Eyebrow>YOUR NEXT MOVE STARTS HERE</Eyebrow><h2>Don't just join the affiliate economy.<br/><em>Build your place in it.</em></h2><p>Mulai bangun identitas profesionalmu bersama Affiliator Passport.</p></div><div><Button>Get your Passport <ArrowRight size={17}/></Button><small>Start building your professional identity.</small></div></div></section>
    <div className="ap-disclaimer">Illustrative product experience. Campaigns, profiles, analytics, verification, and integrations shown in this website are product concepts or sample data until the relevant services are implemented and activated.</div>
  </>;
}

function Platform() {
  return <><PageHero eyebrow="THE PLATFORM" title={<>One Passport.<br/><em>A connected growth ecosystem.</em></>} desc="Lebih dari direktori campaign. Affiliator Passport dirancang untuk mendukung perjalanan profesional dari membangun identitas sampai mengembangkan bisnis."/>
    <section className="ap-section ap-white"><div className="ap-container"><div className="ap-pillar-grid ap-pillar-light">{pillars.map(({icon:Icon,n,title,desc,tags})=><article className="ap-pillar" key={n}><div className="ap-pillar-top"><span>{n}</span><Icon size={23}/></div><h3>{title}</h3><p>{desc}</p><div className="ap-tags">{tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></div></section>
    <section className="ap-section ap-soft"><div className="ap-container ap-two-col"><div><Eyebrow>BUILT AROUND YOUR JOURNEY</Eyebrow><h2>From first campaign<br/>to a real business.</h2><p className="ap-body-copy">Satu fondasi yang dapat berkembang mengikuti kebutuhanmu. Mulai sebagai individu, tumbuh menjadi profesional, lalu bangun tim dan bisnis.</p><Button to="/workspace">Explore product demo</Button></div><div className="ap-feature-list">{['Professional profile & Growth Passport','Campaign and opportunity discovery','Creator and brand connections','Performance and income intelligence','Learning, mentorship and services','Business and team workspace'].map((x,i)=><div key={x}><Check size={17}/><span>{x}</span><small>0{i+1}</small></div>)}</div></div></section>
  </>;
}

function PageHero({eyebrow,title,desc}) {
  return <section className="ap-page-hero"><div className="ap-container"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{desc}</p><div className="ap-hero-actions"><Button>Get your Passport</Button><Button to="/workspace" outline>Explore demo</Button></div></div></section>;
}

function Solutions() {
  return <><PageHero eyebrow="FIND YOUR PLACE" title={<>Different ambitions.<br/><em>One connected ecosystem.</em></>} desc="Pilih ruang yang sesuai dengan peranmu. Setiap bagian ekosistem memiliki kebutuhan dan peluang yang berbeda."/><section className="ap-section ap-white"><div className="ap-container ap-audience-grid">{audiences.map(({icon:Icon,slug,title,hook,desc})=><Link to={`/solutions/${slug}`} className="ap-audience" key={slug}><span className="ap-audience-icon"><Icon size={22}/></span><small>FOR {title.toUpperCase()}</small><h3>{hook}</h3><p>{desc}</p><b>Explore your space <ArrowUpRight size={15}/></b></Link>)}</div></section></>;
}

function Segment() {
  const {slug}=useParams();
  const data=audiences.find(x=>x.slug===slug)||audiences[0];
  return <><PageHero eyebrow={`YOUR SPACE / ${data.title.toUpperCase()}`} title={<>{data.title}.<br/><em>{data.hook}</em></>} desc={data.desc}/>
    <section className="ap-section ap-white"><div className="ap-container ap-two-col"><div><Eyebrow>DESIGNED AROUND YOUR ROLE</Eyebrow><h2>Make your next move count.</h2><p className="ap-body-copy">Affiliator Passport dirancang untuk menghubungkan identitas profesional, peluang, relasi, dan perkembangan bisnis dalam satu pengalaman.</p><Button to="/register">Join the ecosystem</Button></div><div className="ap-feature-list">{['Build a professional identity','Showcase your work and capabilities','Discover relevant opportunities','Connect with potential partners','Track your growth journey','Access learning and business resources'].map((x,i)=><div key={x}><Check size={17}/><span>{x}</span><small>0{i+1}</small></div>)}</div></div></section></>;
}

function Workspace() {
  const [role,setRole]=useState('Affiliator');
  const [tab,setTab]=useState('Overview');
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('All');
  const tabs=['Overview','Campaigns','Creators','Passport','Academy'];
  const filteredCampaigns=sampleCampaigns.filter(x=>(category==='All'||x.category===category)&&`${x.title} ${x.brand} ${x.category}`.toLowerCase().includes(query.toLowerCase()));
  const filteredCreators=sampleCreators.filter(x=>`${x.name} ${x.niche}`.toLowerCase().includes(query.toLowerCase()));
  return <section className="ap-workspace"><div className="ap-container">
    <div className="ap-workspace-head"><div><Eyebrow>PRODUCT EXPERIENCE / INTERACTIVE DEMO</Eyebrow><h1>Your growth, <em>in one place.</em></h1><p>Explore how Affiliator Passport can work for different roles in the affiliate economy.</p></div><span className="ap-demo-label"><span/> DEMO MODE · SAMPLE DATA</span></div>
    <div className="ap-role-switch"><span>VIEW AS</span>{['Affiliator','Creator','Brand','Agency','Network'].map(r=><button className={role===r?'active':''} onClick={()=>{setRole(r);setTab('Overview')}} key={r}>{r}</button>)}</div>
    <div className="ap-app-shell">
      <aside className="ap-app-side"><div className="ap-app-logo"><Fingerprint/> <b>AP<span>.</span></b></div><small>WORKSPACE</small>{tabs.map(t=><button className={tab===t?'active':''} onClick={()=>{setTab(t);setQuery('')}} key={t}>{t==='Overview'?<BarChart3/>:t==='Campaigns'?<Compass/>:t==='Creators'?<Users/>:t==='Passport'?<Fingerprint/>:<BookOpen/>}{t}</button>)}<div className="ap-side-bottom"><ShieldCheck/><span>Demo experience<br/><b>Sample data only</b></span></div></aside>
      <div className="ap-app-main">
        <div className="ap-app-top"><div><small>WORKSPACE / {role.toUpperCase()}</small><h2>{tab==='Overview'?`Welcome to your ${role} workspace`:tab}</h2></div><span className="ap-app-avatar">{role.slice(0,1)}</span></div>
        {tab==='Overview'&&<><div className="ap-welcome-banner"><div><small>YOUR NEXT CHAPTER</small><h3>{role==='Brand'?'Find the right people to grow with.':role==='Agency'?'Bring your partnerships into focus.':role==='Network'?'Connect your affiliate ecosystem.':'Your influence deserves to grow.'}</h3><p>Build your profile, explore opportunities, and make your work more discoverable.</p><button onClick={()=>setTab('Passport')}>Explore your Passport <ArrowRight size={15}/></button></div><Fingerprint size={66}/></div>
          <div className="ap-demo-metrics">{[['Passport status','In progress'],['Opportunities','04 available'],['Connections','12 sample'],['Growth tools','06 modules']].map(([a,b])=><div key={a}><small>{a}</small><b>{b}</b><span>Demo preview</span></div>)}</div>
          <div className="ap-app-bottom-grid"><div className="ap-app-panel"><h3>Recommended next steps</h3>{['Complete your professional profile','Add portfolio and proof of work','Explore opportunities in your niche'].map((x,i)=><p key={x}><span>{i+1}</span>{x}<ArrowUpRight size={14}/></p>)}</div><div className="ap-app-panel"><h3>Explore the ecosystem</h3><p>Campaign discovery <ArrowRight size={14}/></p><p>Professional network <ArrowRight size={14}/></p><p>Learning & resources <ArrowRight size={14}/></p></div></div>
        </>}
        {tab==='Campaigns'&&<><div className="ap-demo-toolbar"><label><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search campaigns or brands..."/></label><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option><option>Beauty</option><option>Lifestyle</option><option>Food & Beverage</option><option>Health & Fitness</option></select></div><div className="ap-demo-list">{filteredCampaigns.map((x,i)=><article key={x.title}><span className="ap-list-icon"><Target/></span><div><small>{x.brand} · {x.category}</small><h3>{x.title}</h3><p>{x.type} · {x.fit}</p></div><b>{x.reward}</b><span className="ap-concept-tag">Sample</span></article>)}{!filteredCampaigns.length&&<p>No matching sample campaigns.</p>}</div></>}
        {tab==='Creators'&&<><div className="ap-demo-toolbar"><label><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search creator or niche..."/></label></div><div className="ap-creator-grid">{filteredCreators.map(x=><article key={x.name}><span className="ap-creator-avatar">{x.initials}</span><h3>{x.name}</h3><p>{x.niche}</p><small>{x.audience} audience · {x.tag}</small><span className="ap-concept-tag">Sample profile</span></article>)}</div>{!filteredCreators.length&&<p>No matching sample creators.</p>}</>}
        {tab==='Passport'&&<div className="ap-passport-demo"><div className="ap-passport-card"><div className="ap-passport-top"><span><Fingerprint/> AFFILIATOR PASSPORT</span><span className="ap-passport-chip">PREVIEW</span></div><div className="ap-passport-avatar">YP</div><small className="ap-passport-label">YOUR PROFESSIONAL IDENTITY</small><h3>Your Name</h3><p>{role} · Your niche · Your specialty</p><div className="ap-passport-line"/><div className="ap-passport-stats"><div><b>—</b><small>Portfolio</small></div><div><b>—</b><small>Skills</small></div><div><b>—</b><small>Achievements</small></div></div><div className="ap-passport-bottom"><span><BadgeCheck/> PROFILE PREVIEW</span><span>YOUR ID</span></div></div><div><Eyebrow>YOUR PROFESSIONAL ASSET</Eyebrow><h3>A profile that grows with you.</h3><p>Bayangkan satu profil yang dapat menunjukkan kemampuan, karya, kategori, pengalaman, dan perjalanan perkembanganmu kepada calon partner.</p><Button>Start your Passport</Button></div></div>}
        {tab==='Academy'&&<div className="ap-demo-list">{[['Affiliate Business Fundamentals','Build a strong foundation'],['Content & Conversion','Create content that connects'],['Brand Partnership Skills','Work better with partners'],['Performance & Growth','Understand your next move']].map(([a,b],i)=><article key={a}><span className="ap-list-icon"><BookOpen/></span><div><small>LEARNING PATH 0{i+1}</small><h3>{a}</h3><p>{b}</p></div><span className="ap-concept-tag">Concept</span></article>)}</div>}
        <div className="ap-demo-disclaimer">This is an interactive product concept using sample data. Accounts, campaign applications, messaging, live tracking, payments, and saved records require backend activation.</div>
      </div>
    </div>
    <div className="ap-workspace-cta"><div><h3>Ready to build your real Passport?</h3><p>Mulai bangun identitas profesionalmu di ekosistem Affiliator Passport.</p></div><Button>Join early access</Button></div>
  </div></section>;
}

function BusinessModel() {
  return <><PageHero eyebrow="ECOSYSTEM MODEL" title={<>A platform where<br/><em>everyone can create value.</em></>} desc="Affiliator Passport menghubungkan kebutuhan talent, brand, agency, educator, dan penyedia layanan dalam satu ekosistem bisnis."/><section className="ap-section ap-white"><div className="ap-container ap-audience-grid">{[['Individuals','Professional identity and growth tools'],['Brands','Partner discovery and campaign operations'],['Agencies','Talent and client workflows'],['Educators','Learning and professional development'],['Service providers','Tools and services marketplace'],['Enterprise','Ecosystem and integration opportunities']].map(([a,b],i)=><article className="ap-audience" key={a}><small>VALUE AREA 0{i+1}</small><h3>{a}</h3><p>{b}</p></article>)}</div></section></>;
}
function Technology() {
  return <><PageHero eyebrow="TRUST & TECHNOLOGY" title={<>Built for a more<br/><em>connected professional economy.</em></>} desc="A modular platform direction designed around professional identity, discovery, collaboration, performance intelligence, and business enablement."/><section className="ap-section ap-white"><div className="ap-container ap-feature-list">{[['Identity & profiles','Professional information, portfolios, and profile controls'],['Discovery & matching','Structured opportunities and partner discovery'],['Performance intelligence','Analytics and tracking integrations as they are implemented'],['Workspace & collaboration','Role-based workflows and organizational access'],['Privacy & governance','Data permissions, security, and platform controls']].map(([a,b],i)=><div key={a}><ShieldCheck/><span><b>{a}</b><br/>{b}</span><small>0{i+1}</small></div>)}</div></section></>;
}
function About() {
  return <><PageHero eyebrow="ABOUT AFFILIATOR PASSPORT" title={<>A better way to build<br/><em>your place in the economy.</em></>} desc="Affiliator Passport is being developed as a professional growth ecosystem for the people and businesses behind affiliate and creator-led commerce."/><section className="ap-section ap-white"><div className="ap-container ap-two-col"><div><Eyebrow>OUR BELIEF</Eyebrow><h2>Your influence should be an asset you can build on.</h2></div><div><p className="ap-body-copy">We believe professional opportunities should not depend only on scattered links, follower counts, or who you happen to know. People need ways to present their capabilities, demonstrate their work, discover opportunities, and build lasting professional relationships.</p><p className="ap-body-copy">Affiliator Passport is a product developed by PT Rakasa Teknologi Indonesia.</p><Button>Join the journey</Button></div></div></section></>;
}
function Contact() {
  const [sent,setSent]=useState(false);
  return <section className="ap-section ap-white"><div className="ap-container ap-form-layout"><div><Eyebrow>LET'S CONNECT</Eyebrow><h1>Let's build<br/><em>something meaningful.</em></h1><p className="ap-body-copy">For brand partnerships, agency collaboration, ecosystem partnerships, and enterprise inquiries.</p></div><form className="ap-form" onSubmit={e=>{e.preventDefault();setSent(true)}}>{sent?<div className="ap-form-success"><Check size={30}/><h3>Thank you!</h3><p>This is a website demo. Connect a form service or backend to receive inquiries.</p><button type="button" onClick={()=>setSent(false)}>Send another inquiry</button></div>:<><label>Name<input required placeholder="Your name"/></label><label>Work email<input type="email" required placeholder="you@company.com"/></label><label>I'm reaching out as<select><option>Brand / Advertiser</option><option>Affiliator / Creator</option><option>Agency / Network</option><option>Educator / Service provider</option><option>Strategic partner</option></select></label><label>Message<textarea rows="4" placeholder="Tell us what you have in mind..."/></label><button className="ap-button">Send inquiry <ArrowUpRight size={16}/></button></>}</form></div></section>;
}
function Register() {
  const [role,setRole]=useState('Affiliator');
  const [done,setDone]=useState(false);
  return <section className="ap-section ap-register"><div className="ap-container ap-register-wrap"><Eyebrow>YOUR PASSPORT STARTS HERE</Eyebrow><h1>Make yourself<br/><em>discoverable.</em></h1><p>Choose your role and take the first step into the Affiliator Passport ecosystem.</p>{done?<div className="ap-form-success"><Check size={30}/><h3>You're ready for the next step.</h3><p>This is a registration preview. Connect authentication and a waitlist backend to save real applications.</p><Button to="/workspace">Explore the demo</Button></div>:<div className="ap-register-card"><h2>How do you see yourself?</h2><div className="ap-role-options">{['Affiliator','Creator','Brand','Agency','Network','Educator'].map(r=><button className={role===r?'active':''} onClick={()=>setRole(r)} key={r}>{r}{role===r&&<Check size={16}/>}</button>)}</div><label>Your name<input placeholder="Your full name"/></label><label>Email address<input type="email" placeholder="you@example.com"/></label><label>Primary niche / industry<input placeholder="e.g. Beauty, Technology, F&B"/></label><button className="ap-button ap-full-button" onClick={()=>setDone(true)}>Continue as {role} <ArrowRight size={17}/></button><small>Demo registration only. Your information is not sent or stored.</small></div>}</div></section>;
}

export { Home, Platform, Solutions, Segment, BusinessModel, Technology, About, Contact, Register, Workspace };
