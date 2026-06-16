import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  orange:     "#E8500A",
  orangeLight:"#FF6B20",
  orangePale: "#FFF3EE",
  orangeDim:  "rgba(232,80,10,0.12)",
  black:      "#111111",
  grayDark:   "#2A2A2A",
  grayMid:    "#6B6B6B",
  grayLight:  "#F5F5F3",
  grayBorder: "#E8E8E8",
  white:      "#FFFFFF",
  green:      "#25D366",
};

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');`;

const globalCSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Inter',sans-serif;background:${C.white};color:${C.black};-webkit-font-smoothing:antialiased}
.serif{font-family:'Playfair Display',serif}
button{cursor:pointer;font-family:'Inter',sans-serif}
input,textarea,select{font-family:'Inter',sans-serif;outline:none}
input:focus,textarea:focus,select:focus{border-color:${C.orange}!important}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:${C.grayLight}}
::-webkit-scrollbar-thumb{background:${C.orange};border-radius:3px}
@media(max-width:768px){
  .hide-mobile{display:none!important}
  .nav-links{display:none!important}
  .grid-2{grid-template-columns:1fr!important}
  .grid-3{grid-template-columns:1fr!important}
  .grid-4{grid-template-columns:1fr 1fr!important}
  .hero-title{font-size:2.6rem!important}
  .section-pad{padding:64px 20px!important}
  .footer-grid{grid-template-columns:1fr 1fr!important}
}
`;

// ─── SERVICES DATA ─────────────────────────────────────────────────────────────
const SERVICES = [
  { id:"sanca",        icon:"◻",  name:"Sancas & Forros",        desc:"Sancas clássicas, iluminadas e decorativas com acabamento impecável para ambientes sofisticados.",          price:"A partir de R$ 180/m",   base:180 },
  { id:"drywall",      icon:"▦",  name:"Drywall",                desc:"Divisórias, forros e sistemas construtivos em drywall com agilidade e precisão técnica.",                   price:"A partir de R$ 120/m²",  base:120 },
  { id:"rebaixamento", icon:"⬜", name:"Rebaixamento de Teto",   desc:"Transformamos espaços com rebaixamentos que combinam estética e funcionalidade.",                           price:"A partir de R$ 95/m²",   base:95  },
  { id:"cortineiro",   icon:"▬",  name:"Cortineiros",            desc:"Cortineiros embutidos ou aparentes que elevam o padrão decorativo de qualquer ambiente.",                   price:"A partir de R$ 220/m",   base:220 },
  { id:"led",          icon:"✦",  name:"Iluminação LED",         desc:"Projetos luminotécnicos integrados ao gesso, criando atmosferas únicas e eficientes.",                      price:"A partir de R$ 85/m",    base:85  },
  { id:"nicho",        icon:"▣",  name:"Nichos & Painéis",       desc:"Nichos decorativos, painéis de TV e revestimentos em gesso que definem o ambiente.",                        price:"A partir de R$ 350/un",  base:350 },
];

const AMBIENTES = ["Sala de Estar","Quarto","Cozinha","Banheiro","Escritório","Espaço Comercial","Área Gourmet","Hall / Corredor"];

const FAQ = [
  { q:"Vocês atendem em quais regiões?",        a:"Atendemos Maringá e toda a região metropolitana, incluindo Sarandi, Paiçandu, Marialva, Mandaguari e cidades vizinhas." },
  { q:"Como funciona o orçamento?",             a:"O orçamento é gratuito e sem compromisso. Preencha o formulário online e nossa equipe entrará em contato pelo WhatsApp com a proposta detalhada." },
  { q:"Trabalham com projetos comerciais?",     a:"Sim, somos especializados em ambientes comerciais — escritórios, clínicas, restaurantes, lojas e condomínios." },
];

const TESTIMONIALS = [
  { name:"Mariana Oliveira",  role:"Arquiteta de Interiores",    text:"A Concept Gesso elevou meus projetos a outro nível. Pontualidade, técnica impecável e acabamento premium. Recomendo sem hesitar.", stars:5 },
  { name:"Carlos Mendes",     role:"Empresário",                  text:"Reformei meu escritório completamente. O resultado superou todas as expectativas — ambientes que transmitem excelência.", stars:5 },
  { name:"Fernanda Costa",    role:"Incorporadora Imobiliária",   text:"Parceria de confiança para todos nossos empreendimentos. Entregam no prazo, com qualidade que valoriza o imóvel.", stars:5 },
];

// ─── PORTFOLIO DATA ────────────────────────────────────────────────────────────
const INITIAL_PORTFOLIO = [
  { id:1, cat:"Residencial", tipo:"Sanca + LED",     titulo:"Sala de Estar — Ed. Unique",          cidade:"Maringá",  desc:"Sanca perimetral com iluminação indireta em ambiente de alto padrão." },
  { id:2, cat:"Comercial",   tipo:"Drywall",          titulo:"Escritório Corporativo",              cidade:"Maringá",  desc:"Divisórias em drywall com acabamento premium para ambiente executivo." },
  { id:3, cat:"Residencial", tipo:"Iluminação LED",   titulo:"Quarto Master — Casa Alto Padrão",   cidade:"Sarandi",  desc:"Projeto luminotécnico integrado ao gesso com efeitos de profundidade." },
  { id:4, cat:"Comercial",   tipo:"Rebaixamento",     titulo:"Clínica Odontológica",               cidade:"Maringá",  desc:"Rebaixamento técnico com iluminação embutida e acabamento limpo." },
  { id:5, cat:"Residencial", tipo:"Cortineiro",       titulo:"Living Integrado",                   cidade:"Paiçandu", desc:"Cortineiro embutido com sanca de iluminação indireta." },
  { id:6, cat:"Comercial",   tipo:"Nicho + Painel",   titulo:"Showroom de Decoração",              cidade:"Maringá",  desc:"Painéis decorativos e nichos que valorizam os produtos expostos." },
];

// ─── CRM DATA ─────────────────────────────────────────────────────────────────
const INITIAL_LEADS = [
  { id:1, name:"Ana Paula Santos",  phone:"(44) 99876-5432", city:"Maringá",  service:"Sanca + LED",       value:"R$ 4.800", status:"novo",       date:"10/06", obs:"Sala e quarto master" },
  { id:2, name:"Roberto Alves",     phone:"(44) 98765-4321", city:"Sarandi",  service:"Drywall",           value:"R$ 7.200", status:"negociando", date:"09/06", obs:"Escritório 120m²" },
  { id:3, name:"Juliana Ferreira",  phone:"(44) 97654-3210", city:"Maringá",  service:"Rebaixamento",      value:"R$ 3.100", status:"enviado",    date:"08/06", obs:"Cozinha e sala" },
  { id:4, name:"Marcos Lima",       phone:"(44) 96543-2109", city:"Paiçandu", service:"Cortineiro",        value:"R$ 1.900", status:"fechado",    date:"05/06", obs:"3 ambientes" },
  { id:5, name:"Sofia Rocha",       phone:"(44) 95432-1098", city:"Maringá",  service:"Nicho + Painel",   value:"R$ 2.400", status:"em_obra",    date:"01/06", obs:"Painel TV + nichos" },
];

const STATUS_CFG = {
  novo:       { label:"Novo Lead",          color:"#E8500A", bg:"#FFF3EE" },
  negociando: { label:"Em Negociação",      color:"#1D6FA8", bg:"#EBF4FC" },
  enviado:    { label:"Orçamento Enviado",  color:"#7B5EA7", bg:"#F4EFFE" },
  fechado:    { label:"Fechado",            color:"#1A7A4A", bg:"#E6F5EE" },
  em_obra:    { label:"Em Obra",            color:"#B35900", bg:"#FFF0E0" },
  concluido:  { label:"Concluído",          color:C.grayMid,  bg:C.grayLight },
};
const STATUS_ORDER = ["novo","negociando","enviado","fechado","em_obra","concluido"];

// ─── PRIMITIVES ────────────────────────────────────────────────────────────────

function Logo({ size=28, light=false }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      {/* Ícone G em quadrado arredondado - fiel ao logo original */}
      <svg width={size} height={size} viewBox="0 0 40 40">
        <rect width="40" height="40" rx="7" fill={C.orange}/>
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
          fontFamily="'Playfair Display',serif" fontWeight="700"
          fontSize="22" fill={C.white}>G</text>
      </svg>
      <div style={{ lineHeight:1 }}>
        <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:size*0.62, color:light?C.white:C.black, letterSpacing:-0.3 }}>Concept</div>
        <div style={{ fontFamily:"'Inter',sans-serif", fontWeight:600, fontSize:size*0.33, color:C.orange, letterSpacing:3, textTransform:"uppercase", marginTop:1 }}>— Gesso —</div>
      </div>
    </div>
  );
}

function Btn({ children, variant="primary", onClick, style={}, small=false, full=false }) {
  const base = {
    display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6,
    padding: small ? "8px 20px" : "13px 32px",
    fontSize: small ? 12 : 14, fontWeight:500, border:"none",
    letterSpacing:0.4, transition:"all .18s", borderRadius:3,
    width: full ? "100%" : "auto", ...style,
  };
  const v = {
    primary: { ...base, background:C.orange, color:C.white },
    outline:  { ...base, background:"transparent", color:C.black, border:`1.5px solid ${C.black}` },
    ghost:    { ...base, background:"transparent", color:C.orange, border:`1.5px solid ${C.orange}` },
    white:    { ...base, background:C.white, color:C.orange },
    whiteOut: { ...base, background:"transparent", color:C.white, border:`2px solid ${C.white}` },
  };
  return <button style={v[variant]||v.primary} onClick={onClick}>{children}</button>;
}

function SectionLabel({ children, light=false }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
      <div style={{ width:28, height:2, background:C.orange }}/>
      <span style={{ fontFamily:"'Inter',sans-serif", fontWeight:500, fontSize:11, letterSpacing:3, textTransform:"uppercase", color:C.orange }}>{children}</span>
    </div>
  );
}

function Stars({ n }) {
  return <span style={{ color:C.orange, fontSize:14, letterSpacing:2 }}>{"★".repeat(n)}</span>;
}

function Input({ label, value, onChange, placeholder, type="text", rows }) {
  const s = { width:"100%", padding:"12px 16px", border:`1.5px solid ${C.grayBorder}`, borderRadius:4, fontSize:15, background:C.white, color:C.black, transition:"border .15s" };
  return (
    <div>
      {label && <label style={{ display:"block", fontSize:13, fontWeight:500, color:C.grayDark, marginBottom:8 }}>{label}</label>}
      {rows
        ? <textarea rows={rows} value={value} onChange={onChange} placeholder={placeholder} style={{ ...s, resize:"vertical" }}/>
        : <input type={type} value={value} onChange={onChange} placeholder={placeholder} style={s}/>
      }
    </div>
  );
}

// ─── PAGE: HOME ────────────────────────────────────────────────────────────────
function PageHome({ setPage }) {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <div>
      {/* HERO */}
      <section style={{ position:"relative", minHeight:"94vh", background:C.black, display:"flex", alignItems:"center", overflow:"hidden" }}>
        {/* Grid decorativo SVG */}
        <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", opacity:0.06 }} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          {[...Array(13)].map((_,i)=><line key={`v${i}`} x1={i*100} y1="0" x2={i*100} y2="800" stroke={C.orange} strokeWidth="0.5"/>)}
          {[...Array(9)].map((_,i)=><line key={`h${i}`} x1="0" y1={i*100} x2="1200" y2={i*100} stroke={C.orange} strokeWidth="0.5"/>)}
        </svg>
        {/* Bloco laranja diagonal */}
        <div style={{ position:"absolute", right:0, top:0, width:"40%", height:"100%", background:C.orange, clipPath:"polygon(18% 0,100% 0,100% 100%,0% 100%)", opacity:0.07 }}/>
        <div style={{ position:"absolute", right:"6%", bottom:"12%", width:260, height:260, border:`1px solid ${C.orange}`, opacity:0.12, transform:"rotate(15deg)" }}/>
        <div style={{ position:"absolute", right:"10%", bottom:"18%", width:140, height:140, border:`1px solid ${C.orange}`, opacity:0.18, transform:"rotate(15deg)" }}/>

        <div style={{ position:"relative", maxWidth:1120, margin:"0 auto", padding:"80px 40px", width:"100%" }}>
          <SectionLabel>Maringá e Região — Desde 2015</SectionLabel>
          <h1 className="hero-title" style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:"5rem", color:C.white, lineHeight:1.06, maxWidth:700, marginBottom:28 }}>
            Transformamos<br/>espaços em<br/><span style={{ color:C.orange, fontStyle:"italic" }}>obras de arte.</span>
          </h1>
          <p style={{ fontSize:17, color:"rgba(255,255,255,0.6)", maxWidth:480, lineHeight:1.8, marginBottom:40 }}>
            Gesso decorativo, drywall, sancas e iluminação LED com acabamento premium para projetos residenciais e comerciais de alto padrão.
          </p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <Btn onClick={()=>setPage("orcamento")}>Solicitar Orçamento Grátis →</Btn>
            <Btn variant="whiteOut" onClick={()=>setPage("portfolio")}>Ver Portfólio</Btn>
          </div>
          <div style={{ marginTop:64, display:"flex", gap:52, flexWrap:"wrap" }}>
            {[["800+","Projetos Entregues"]].map(([v,l])=>(
              <div key={l}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:36, color:C.orange, fontWeight:700 }}>{v}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.45)", letterSpacing:1.5, textTransform:"uppercase", marginTop:3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="section-pad" style={{ background:C.white, padding:"96px 40px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }} className="grid-2">
          <div>
            <SectionLabel>Quem Somos</SectionLabel>
            <h2 className="serif" style={{ fontSize:44, fontWeight:700, lineHeight:1.15, marginBottom:24 }}>
              Excelência técnica com design sofisticado
            </h2>
            <p style={{ fontSize:16, color:C.grayMid, lineHeight:1.9, marginBottom:20 }}>
              A Concept Gesso é referência em acabamentos de alto padrão em Maringá. Atuamos com gesso decorativo, drywall, sancas, cortineiros e iluminação LED, entregando projetos que unem precisão técnica e estética sofisticada.
            </p>
            <p style={{ fontSize:16, color:C.grayMid, lineHeight:1.9, marginBottom:36 }}>
              Nossa equipe especializada atende projetos residenciais e comerciais, sempre com pontualidade, qualidade nos materiais e acabamento que encanta. Cada detalhe é tratado como obra de arte.
            </p>
            <Btn onClick={()=>setPage("servicos")}>Conheça Nossos Serviços →</Btn>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }} className="grid-2">
            {[
              ["Equipe Especializada","Profissionais com mais de 10 anos de experiência no mercado"],
              ["Materiais Premium","Apenas gesso e sistemas de alta performance e durabilidade"],
              ["Projetos Exclusivos","Cada obra é tratada com atenção individualizada aos detalhes"],
              ["Entrega no Prazo","Cronograma rigoroso para não atrasar sua obra ou inauguração"],
            ].map(([t,d])=>(
              <div key={t} style={{ background:C.grayLight, padding:"24px 20px", borderRadius:4 }}>
                <div style={{ width:32, height:3, background:C.orange, marginBottom:14 }}/>
                <div style={{ fontSize:14, fontWeight:600, marginBottom:8 }}>{t}</div>
                <div style={{ fontSize:13, color:C.grayMid, lineHeight:1.7 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="section-pad" style={{ background:C.grayLight, padding:"96px 40px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <SectionLabel>Soluções em Gesso e Drywall</SectionLabel>
            <h2 className="serif" style={{ fontSize:44, fontWeight:700, maxWidth:520, margin:"0 auto" }}>
              Serviços completos em gesso e acabamento
            </h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }} className="grid-3">
            {SERVICES.map(s=>(
              <div key={s.id} style={{ background:C.white, padding:"32px 28px", borderRadius:4, borderTop:`3px solid ${C.orange}` }}>
                <div style={{ fontSize:28, marginBottom:16, color:C.orange }}>{s.icon}</div>
                <h3 className="serif" style={{ fontSize:22, fontWeight:600, marginBottom:10 }}>{s.name}</h3>
                <p style={{ fontSize:14, color:C.grayMid, lineHeight:1.8, marginBottom:16 }}>{s.desc}</p>
                <span style={{ fontSize:12, fontWeight:600, color:C.orange, letterSpacing:0.5 }}>{s.price}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:44 }}>
            <Btn onClick={()=>setPage("orcamento")}>Solicitar Orçamento Gratuito →</Btn>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="section-pad" style={{ background:C.black, padding:"96px 40px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <SectionLabel>Depoimentos</SectionLabel>
            <h2 className="serif" style={{ fontSize:44, fontWeight:700, color:C.white }}>O que dizem nossos clientes</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }} className="grid-3">
            {TESTIMONIALS.map(t=>(
              <div key={t.name} style={{ background:"rgba(255,255,255,0.04)", padding:"32px 28px", borderRadius:4, border:"1px solid rgba(255,255,255,0.08)" }}>
                <Stars n={t.stars}/>
                <p style={{ fontSize:15, color:"rgba(255,255,255,0.72)", lineHeight:1.85, margin:"16px 0 24px", fontStyle:"italic" }}>"{t.text}"</p>
                <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:20 }}>
                  <div style={{ fontWeight:600, color:C.white, fontSize:14 }}>{t.name}</div>
                  <div style={{ fontSize:12, color:C.orange, marginTop:3 }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ background:C.white, padding:"96px 40px" }}>
        <div style={{ maxWidth:760, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <SectionLabel>Dúvidas Frequentes</SectionLabel>
            <h2 className="serif" style={{ fontSize:44, fontWeight:700 }}>Perguntas frequentes</h2>
          </div>
          {FAQ.map((f,i)=>(
            <div key={i} style={{ borderBottom:`1px solid ${C.grayBorder}`, cursor:"pointer" }} onClick={()=>setFaqOpen(faqOpen===i?null:i)}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"22px 0" }}>
                <span style={{ fontWeight:500, fontSize:16 }}>{f.q}</span>
                <span style={{ color:C.orange, fontSize:22, fontWeight:300, flexShrink:0, marginLeft:16 }}>{faqOpen===i?"−":"+"}</span>
              </div>
              {faqOpen===i && <p style={{ fontSize:14, color:C.grayMid, lineHeight:1.85, paddingBottom:22 }}>{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ background:C.orange, padding:"80px 40px", textAlign:"center" }}>
        <h2 className="serif" style={{ fontSize:44, fontWeight:700, color:C.white, marginBottom:16 }}>Pronto para transformar seu espaço?</h2>
        <p style={{ fontSize:17, color:"rgba(255,255,255,0.85)", marginBottom:36 }}>Orçamento gratuito em até 24 horas. Sem compromisso.</p>
        <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
          <Btn variant="white" onClick={()=>setPage("orcamento")}>Solicitar Orçamento →</Btn>
        </div>
      </section>
    </div>
  );
}

// ─── PAGE: SERVIÇOS ────────────────────────────────────────────────────────────
function PageServicos({ setPage }) {
  return (
    <div style={{ minHeight:"80vh" }}>
      <div style={{ background:C.black, padding:"80px 40px 100px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <SectionLabel>Especialidades</SectionLabel>
          <h1 className="serif" style={{ fontSize:52, fontWeight:700, color:C.white, maxWidth:560, lineHeight:1.1 }}>
            Serviços de alto padrão em gesso e acabamento
          </h1>
        </div>
      </div>
      <div style={{ maxWidth:1120, margin:"-40px auto 0", padding:"0 40px 80px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(340px,1fr))", gap:28 }} className="grid-3">
          {SERVICES.map(s=>(
            <div key={s.id} style={{ background:C.white, borderRadius:4, overflow:"hidden", boxShadow:"0 2px 16px rgba(0,0,0,0.07)" }}>
              <div style={{ height:6, background:C.orange }}/>
              <div style={{ padding:"28px 28px 32px" }}>
                <div style={{ fontSize:36, marginBottom:16, color:C.orange }}>{s.icon}</div>
                <h3 className="serif" style={{ fontSize:26, fontWeight:600, marginBottom:12 }}>{s.name}</h3>
                <p style={{ fontSize:14, color:C.grayMid, lineHeight:1.85, marginBottom:20 }}>{s.desc}</p>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:16, borderTop:`1px solid ${C.grayLight}` }}>
                  <span style={{ fontWeight:700, color:C.orange, fontSize:15 }}>{s.price}</span>
                  <Btn small onClick={()=>setPage("orcamento")}>Orçar →</Btn>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:56, padding:"48px", background:C.orangePale, borderRadius:4 }}>
          <h2 className="serif" style={{ fontSize:36, marginBottom:14 }}>Projeto personalizado?</h2>
          <p style={{ color:C.grayMid, marginBottom:28 }}>Combinamos diferentes serviços para criar o ambiente ideal para você.</p>
          <Btn onClick={()=>setPage("orcamento")}>Solicitar Orçamento Personalizado →</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: PORTFÓLIO ───────────────────────────────────────────────────────────
function PagePortfolio() {
  const [filter, setFilter] = useState("Todos");
  const [items, setItems] = useState(INITIAL_PORTFOLIO);
  const [showAdmin, setShowAdmin] = useState(false);
  const [newItem, setNewItem] = useState({ cat:"Residencial", tipo:"", titulo:"", cidade:"Maringá", desc:"", img:"" });
  const [imgFile, setImgFile] = useState(null);
  const fileRef = useRef();

  const cats = ["Todos","Residencial","Comercial"];
  const filtered = filter==="Todos" ? items : items.filter(p=>p.cat===filter);

  const placeholderColors = ["#D4B896","#B8A898","#C4A882","#9E8878","#BFAB9A","#A89480","#C8B8A0","#B0A090"];

  const handleAddItem = () => {
    if (!newItem.titulo) return;
    const id = Date.now();
    let img = newItem.img;
    if (imgFile) img = URL.createObjectURL(imgFile);
    setItems(prev=>[...prev, { ...newItem, id, img }]);
    setNewItem({ cat:"Residencial", tipo:"", titulo:"", cidade:"Maringá", desc:"", img:"" });
    setImgFile(null);
    setShowAdmin(false);
  };

  return (
    <div style={{ minHeight:"80vh" }}>
      <div style={{ background:C.black, padding:"80px 40px 100px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:20 }}>
          <div>
            <SectionLabel>Nossos Trabalhos</SectionLabel>
            <h1 className="serif" style={{ fontSize:52, fontWeight:700, color:C.white, maxWidth:560, lineHeight:1.1 }}>Portfólio de Obras</h1>
          </div>
          <Btn variant="ghost" onClick={()=>setShowAdmin(!showAdmin)}>
            {showAdmin?"Fechar":"+ Adicionar Projeto"}
          </Btn>
        </div>
      </div>

      <div style={{ maxWidth:1120, margin:"-40px auto 0", padding:"0 40px 80px" }}>
        {/* Painel admin para adicionar */}
        {showAdmin && (
          <div style={{ background:C.white, borderRadius:4, padding:"32px", marginBottom:32, boxShadow:"0 4px 24px rgba(0,0,0,0.1)", border:`1px solid ${C.grayBorder}` }}>
            <h3 className="serif" style={{ fontSize:22, marginBottom:24 }}>Adicionar Novo Projeto</h3>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }} className="grid-2">
              <div>
                <label style={{ fontSize:13, fontWeight:500, display:"block", marginBottom:8 }}>Categoria</label>
                <select value={newItem.cat} onChange={e=>setNewItem(p=>({...p,cat:e.target.value}))}
                  style={{ width:"100%", padding:"12px 16px", border:`1.5px solid ${C.grayBorder}`, borderRadius:4, fontSize:15 }}>
                  <option>Residencial</option><option>Comercial</option>
                </select>
              </div>
              <Input label="Tipo de Serviço" value={newItem.tipo} onChange={e=>setNewItem(p=>({...p,tipo:e.target.value}))} placeholder="Ex: Sanca + LED"/>
              <Input label="Título do Projeto" value={newItem.titulo} onChange={e=>setNewItem(p=>({...p,titulo:e.target.value}))} placeholder="Ex: Sala de Estar Ed. Unique"/>
              <Input label="Cidade" value={newItem.cidade} onChange={e=>setNewItem(p=>({...p,cidade:e.target.value}))} placeholder="Ex: Maringá"/>
            </div>
            <div style={{ marginBottom:16 }}>
              <Input label="Descrição" value={newItem.desc} onChange={e=>setNewItem(p=>({...p,desc:e.target.value}))} placeholder="Descreva o projeto..." rows={3}/>
            </div>
            <div style={{ marginBottom:24 }}>
              <label style={{ fontSize:13, fontWeight:500, display:"block", marginBottom:8 }}>Foto do Projeto</label>
              <div style={{ display:"flex", gap:12, alignItems:"center", flexWrap:"wrap" }}>
                <Btn small variant="ghost" onClick={()=>fileRef.current?.click()}>📷 Selecionar Imagem</Btn>
                {imgFile && <span style={{ fontSize:13, color:C.grayMid }}>✓ {imgFile.name}</span>}
                <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }} onChange={e=>setImgFile(e.target.files[0])}/>
              </div>
              {!imgFile && (
                <div style={{ marginTop:10 }}>
                  <Input value={newItem.img} onChange={e=>setNewItem(p=>({...p,img:e.target.value}))} placeholder="Ou cole uma URL de imagem"/>
                </div>
              )}
            </div>
            <div style={{ display:"flex", gap:12 }}>
              <Btn onClick={handleAddItem}>Adicionar ao Portfólio</Btn>
              <Btn variant="outline" onClick={()=>setShowAdmin(false)}>Cancelar</Btn>
            </div>
          </div>
        )}

        {/* Filtros */}
        <div style={{ display:"flex", gap:8, marginBottom:40, background:C.white, padding:"20px 24px", borderRadius:4, boxShadow:"0 4px 20px rgba(0,0,0,0.07)" }}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setFilter(c)}
              style={{ padding:"9px 22px", borderRadius:3, border:`1.5px solid ${filter===c?C.orange:C.grayBorder}`, background:filter===c?C.orange:C.white, color:filter===c?C.white:C.grayMid, fontSize:13, fontWeight:500 }}>
              {c}
            </button>
          ))}
          <span style={{ fontSize:13, color:C.grayMid, display:"flex", alignItems:"center", marginLeft:"auto" }}>{filtered.length} projeto{filtered.length!==1?"s":""}</span>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:24 }}>
          {filtered.map((p,i)=>(
            <div key={p.id} style={{ borderRadius:4, overflow:"hidden", background:C.white, boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ height:220, background:p.img?"transparent":placeholderColors[i%placeholderColors.length], position:"relative", overflow:"hidden" }}>
                {p.img
                  ? <img src={p.img} alt={p.titulo} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                  : (
                    <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.3)" }}>
                      <div style={{ fontSize:48 }}>◻</div>
                      <div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", marginTop:8 }}>Foto do Projeto</div>
                    </div>
                  )
                }
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.45))" }}/>
                <span style={{ position:"absolute", top:14, right:14, background:C.orange, color:C.white, fontSize:11, fontWeight:600, padding:"4px 12px", borderRadius:2, letterSpacing:0.5 }}>{p.cat}</span>
              </div>
              <div style={{ padding:"20px 22px" }}>
                <div style={{ fontSize:11, fontWeight:600, letterSpacing:2, textTransform:"uppercase", color:C.orange, marginBottom:8 }}>{p.tipo}</div>
                <h3 className="serif" style={{ fontSize:19, fontWeight:600, marginBottom:8 }}>{p.titulo}</h3>
                {p.desc && <p style={{ fontSize:13, color:C.grayMid, lineHeight:1.65, marginBottom:8 }}>{p.desc}</p>}
                <div style={{ fontSize:13, color:C.grayMid, display:"flex", alignItems:"center", gap:4 }}>📍 {p.cidade}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: ORÇAMENTO ───────────────────────────────────────────────────────────
function PageOrcamento() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ ambiente:"", servicos:[], area:"", cidade:"", prazo:"", obs:"", name:"", phone:"" });
  const [submitted, setSubmitted] = useState(false);

  const servicosList = SERVICES.map(s=>({ id:s.id, label:s.name, base:s.base }));
  const toggle = (id) => setForm(f=>({ ...f, servicos: f.servicos.includes(id)?f.servicos.filter(x=>x!==id):[...f.servicos,id] }));

  const estimativa = () => {
    const area = parseFloat(form.area)||20;
    return form.servicos.reduce((acc,sid)=>{
      const s = servicosList.find(x=>x.id===sid);
      return acc + (s?s.base*area:200*area);
    },0);
  };

  const steps = [
    {
      title:"Tipo de Ambiente",
      content:(
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:12 }}>
          {AMBIENTES.map(a=>(
            <div key={a} onClick={()=>setForm(f=>({...f,ambiente:a}))}
              style={{ padding:"16px 12px", textAlign:"center", cursor:"pointer", borderRadius:4, fontSize:14, fontWeight:500, border:`2px solid ${form.ambiente===a?C.orange:C.grayBorder}`, background:form.ambiente===a?C.orangePale:C.white, color:form.ambiente===a?C.orange:C.black }}>
              {a}
            </div>
          ))}
        </div>
      ),
    },
    {
      title:"Serviços Desejados",
      content:(
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:12 }}>
          {servicosList.map(s=>(
            <div key={s.id} onClick={()=>toggle(s.id)}
              style={{ padding:"16px 14px", textAlign:"center", cursor:"pointer", borderRadius:4, fontSize:13, fontWeight:500, border:`2px solid ${form.servicos.includes(s.id)?C.orange:C.grayBorder}`, background:form.servicos.includes(s.id)?C.orangePale:C.white, color:form.servicos.includes(s.id)?C.orange:C.black }}>
              {s.label}
            </div>
          ))}
        </div>
      ),
    },
    {
      title:"Detalhes do Projeto",
      content:(
        <div style={{ display:"grid", gap:18 }}>
          <Input label="Metragem aproximada (m²)" value={form.area} onChange={e=>setForm(f=>({...f,area:e.target.value}))} placeholder="Ex: 25" type="number"/>
          <Input label="Cidade" value={form.cidade} onChange={e=>setForm(f=>({...f,cidade:e.target.value}))} placeholder="Ex: Maringá"/>

          <Input label="Observações adicionais" value={form.obs} onChange={e=>setForm(f=>({...f,obs:e.target.value}))} placeholder="Descreva mais detalhes sobre o projeto..." rows={3}/>
        </div>
      ),
    },
    {
      title:"Seus Dados de Contato",
      content:(
        <div style={{ display:"grid", gap:18 }}>
          <Input label="Nome completo" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="Ex: João da Silva"/>
          <Input label="WhatsApp" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} placeholder="(44) 99999-9999"/>
          {estimativa()>0 && (
            <div style={{ background:C.orangePale, border:`1px solid ${C.orange}`, borderRadius:4, padding:"20px 24px" }}>
              <div style={{ fontSize:11, fontWeight:600, letterSpacing:2, textTransform:"uppercase", color:C.orange, marginBottom:8 }}>Estimativa Prévia</div>
              <div className="serif" style={{ fontSize:32, color:C.orange, fontWeight:700 }}>
                R$ {estimativa().toLocaleString("pt-BR",{minimumFractionDigits:0})}
              </div>
              <div style={{ fontSize:12, color:C.grayMid, marginTop:6 }}>* Valor estimado sujeito a vistoria técnica no local</div>
            </div>
          )}
        </div>
      ),
    },
  ];

  if (submitted) {
    return (
      <div style={{ minHeight:"80vh", display:"flex", alignItems:"center", justifyContent:"center", padding:40 }}>
        <div style={{ textAlign:"center", maxWidth:520 }}>
          <div style={{ width:72, height:72, background:C.orange, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 28px", fontSize:28, color:C.white }}>✓</div>
          <h2 className="serif" style={{ fontSize:36, marginBottom:16 }}>Orçamento recebido!</h2>
          <p style={{ color:C.grayMid, lineHeight:1.8, marginBottom:28 }}>
            <strong>{form.name}</strong>, recebemos sua solicitação. Nossa equipe entrará em contato pelo WhatsApp <strong>{form.phone}</strong> em até 24 horas.
          </p>
          <div style={{ background:C.orangePale, borderRadius:4, padding:"16px 20px", marginBottom:28, textAlign:"left" }}>
            <div style={{ fontSize:11, fontWeight:600, letterSpacing:1.5, textTransform:"uppercase", color:C.orange, marginBottom:10 }}>Resumo do Projeto</div>
            <div style={{ fontSize:14, color:C.grayDark, lineHeight:2 }}>
              <div><span style={{ color:C.grayMid }}>Ambiente:</span> {form.ambiente}</div>
              <div><span style={{ color:C.grayMid }}>Serviços:</span> {form.servicos.join(", ")}</div>
              <div><span style={{ color:C.grayMid }}>Cidade:</span> {form.cidade}</div>
              {estimativa()>0 && <div><span style={{ color:C.grayMid }}>Estimativa:</span> <strong style={{ color:C.orange }}>R$ {estimativa().toLocaleString("pt-BR")}</strong></div>}
            </div>
          </div>
          <Btn onClick={()=>{ setSubmitted(false); setStep(0); setForm({ ambiente:"",servicos:[],area:"",cidade:"",prazo:"",obs:"",name:"",phone:"" }); }}>Novo Orçamento</Btn>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight:"80vh", background:C.grayLight }}>
      <div style={{ background:C.black, padding:"60px 40px 80px" }}>
        <div style={{ maxWidth:680, margin:"0 auto", textAlign:"center" }}>
          <SectionLabel>Orçamento Online</SectionLabel>
          <h1 className="serif" style={{ fontSize:44, fontWeight:700, color:C.white, marginBottom:14 }}>Solicite seu orçamento grátis</h1>
          <p style={{ color:"rgba(255,255,255,0.55)", fontSize:16 }}>Preencha as informações e nossa equipe entrará em contato pelo WhatsApp.</p>
        </div>
      </div>
      <div style={{ maxWidth:700, margin:"-40px auto 0", padding:"0 24px 80px", position:"relative" }}>
        {/* Progress */}
        <div style={{ background:C.white, borderRadius:4, padding:"20px 24px", marginBottom:24, display:"flex", gap:0 }}>
          {steps.map((s,i)=>(
            <div key={i} style={{ flex:1, display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:28, height:28, borderRadius:"50%", flexShrink:0, background:i<=step?C.orange:"#E8E8E8", color:i<=step?C.white:C.grayMid, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:600 }}>
                {i<step?"✓":i+1}
              </div>
              <span className="hide-mobile" style={{ fontSize:11, color:i===step?C.orange:C.grayMid, fontWeight:i===step?600:400 }}>{s.title}</span>
              {i<steps.length-1 && <div style={{ flex:1, height:1, background:i<step?C.orange:C.grayBorder, marginLeft:4 }}/>}
            </div>
          ))}
        </div>
        <div style={{ background:C.white, borderRadius:4, padding:"36px 32px" }}>
          <h3 className="serif" style={{ fontSize:26, fontWeight:600, marginBottom:28 }}>{steps[step].title}</h3>
          {steps[step].content}
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:36 }}>
            {step>0 ? <Btn variant="outline" onClick={()=>setStep(s=>s-1)}>← Anterior</Btn> : <span/>}
            {step<steps.length-1
              ? <Btn onClick={()=>setStep(s=>s+1)}>Próximo →</Btn>
              : <Btn onClick={()=>{ if(form.name&&form.phone) setSubmitted(true); }}>Enviar Solicitação ✓</Btn>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: CONCEPT IA ──────────────────────────────────────────────────────────
function PageAgente() {
  const [messages, setMessages] = useState([
    { role:"assistant", text:"Olá! Sou a **Concept IA**, assistente virtual da Concept Gesso. 🏗️\n\nEstou aqui para te ajudar com informações sobre nossos serviços, tirar suas dúvidas e auxiliar na solicitação do seu orçamento.\n\nComo posso te ajudar hoje?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(()=>{ bottomRef.current?.scrollIntoView({ behavior:"smooth" }); },[messages]);

  const send = async () => {
    if (!input.trim()||loading) return;
    const text = input.trim();
    setInput("");
    setMessages(p=>[...p,{ role:"user", text }]);
    setLoading(true);
    try {
      const history = messages.map(m=>({ role:m.role==="assistant"?"assistant":"user", content:m.text }));
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-6",
          max_tokens:1000,
          system:`Você é a Concept IA, assistente virtual sofisticada e profissional da Concept Gesso, empresa premium de gesso decorativo e acabamentos em Maringá/PR.

Personalidade: profissional, educada, sofisticada, atenciosa. Tom premium mas acessível.

Serviços e preços:
- Sancas & Forros: R$ 180/m
- Drywall: R$ 120/m²
- Rebaixamento de Teto: R$ 95/m²
- Cortineiros: R$ 220/m
- Iluminação LED: R$ 85/m
- Nichos & Painéis: R$ 350/un

Ao atender:
1. Esclareça dúvidas com detalhes técnicos e preços base
2. Para orçamento, colete: nome, telefone, cidade, ambiente, serviços, metragem aproximada
3. Use **negrito** para valores e termos importantes
4. Seja concisa mas completa. Máximo 150 palavras por resposta
5. WhatsApp: (44) 99725-3199
6. Atendemos: Maringá, Sarandi, Paiçandu, Marialva e região`,
          messages:[...history,{ role:"user", content:text }],
        }),
      });
      const data = await res.json();
      const reply = data.content?.map(c=>c.text||"").join("")||"Desculpe, não consegui processar sua mensagem.";
      setMessages(p=>[...p,{ role:"assistant", text:reply }]);
    } catch {
      setMessages(p=>[...p,{ role:"assistant", text:"Desculpe, estou com dificuldade técnica. Por favor, entre em contato pelo WhatsApp: **(44) 99725-3199**." }]);
    } finally { setLoading(false); }
  };

  const quickReplies = ["Quero um orçamento","Quais serviços vocês oferecem?","Qual a área de atendimento?"];

  const renderText = (text) => text.split(/(\*\*[^*]+\*\*)/).map((part,i)=>
    part.startsWith("**")&&part.endsWith("**")
      ? <strong key={i}>{part.slice(2,-2)}</strong>
      : <span key={i}>{part.replace(/\n/g,"\n")}</span>
  );

  return (
    <div style={{ minHeight:"100vh", background:C.grayLight, display:"flex", flexDirection:"column" }}>
      <div style={{ background:C.black, padding:"0 24px", display:"flex", alignItems:"center", gap:16, height:64, borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ width:40, height:40, background:C.orange, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Playfair Display',serif", fontWeight:700, color:C.white, fontSize:18 }}>C</div>
        <div>
          <div style={{ color:C.white, fontWeight:600, fontSize:15 }}>Concept IA</div>
          <div style={{ fontSize:11, color:C.orange, letterSpacing:0.5 }}>● Online agora · Assistente Virtual</div>
        </div>
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:"24px 16px", display:"flex", flexDirection:"column", gap:16, maxWidth:760, width:"100%", margin:"0 auto" }}>
        {messages.map((m,i)=>(
          <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", gap:10 }}>
            {m.role==="assistant" && (
              <div style={{ width:32, height:32, background:C.orange, borderRadius:"50%", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", color:C.white, fontSize:12, fontWeight:700, marginTop:4 }}>C</div>
            )}
            <div style={{ maxWidth:"72%", padding:"14px 18px", borderRadius:m.role==="user"?"18px 4px 18px 18px":"4px 18px 18px 18px", background:m.role==="user"?C.orange:C.white, color:m.role==="user"?C.white:C.black, fontSize:14, lineHeight:1.75, boxShadow:"0 1px 4px rgba(0,0,0,0.07)", whiteSpace:"pre-wrap" }}>
              {renderText(m.text)}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display:"flex", gap:10 }}>
            <div style={{ width:32, height:32, background:C.orange, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", color:C.white, fontSize:12, fontWeight:700 }}>C</div>
            <div style={{ background:C.white, padding:"14px 18px", borderRadius:"4px 18px 18px 18px", boxShadow:"0 1px 4px rgba(0,0,0,0.07)" }}>
              <span style={{ fontSize:20, letterSpacing:4, color:C.orange }}>•••</span>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>
      <div style={{ padding:"8px 16px", display:"flex", gap:8, overflowX:"auto", maxWidth:760, width:"100%", margin:"0 auto" }}>
        {quickReplies.map(q=>(
          <button key={q} onClick={()=>setInput(q)}
            style={{ flexShrink:0, padding:"7px 14px", borderRadius:20, border:`1px solid ${C.orange}`, background:C.white, color:C.orange, fontSize:12, cursor:"pointer" }}>
            {q}
          </button>
        ))}
      </div>
      <div style={{ padding:"12px 16px 20px", background:C.white, borderTop:`1px solid ${C.grayBorder}` }}>
        <div style={{ maxWidth:760, margin:"0 auto", display:"flex", gap:10 }}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}
            placeholder="Digite sua mensagem..."
            style={{ flex:1, padding:"12px 18px", border:`1.5px solid ${C.grayBorder}`, borderRadius:28, fontSize:15 }}/>
          <button onClick={send}
            style={{ width:48, height:48, background:C.orange, border:"none", borderRadius:"50%", color:C.white, fontSize:20, display:"flex", alignItems:"center", justifyContent:"center" }}>↑</button>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: PAINEL / CRM ────────────────────────────────────────────────────────
function PagePainel() {
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [selected, setSelected] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState(null);
  const [filter, setFilter] = useState("todos");
  const [showNew, setShowNew] = useState(false);
  const [newLead, setNewLead] = useState({ name:"", phone:"", city:"Maringá", service:"", value:"", obs:"" });
  const [tab, setTab] = useState("leads");
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [tarefas, setTarefas] = useState([
    { id:1, texto:"Visitar obra Ana Paula — Maringá", feito:false, prioridade:"alta" },
    { id:2, texto:"Enviar proposta Roberto — Drywall 120m²", feito:false, prioridade:"alta" },
    { id:3, texto:"Comprar material para obra Sofia", feito:false, prioridade:"media" },
    { id:4, texto:"Ligar para Juliana confirmar data", feito:true, prioridade:"baixa" },
  ]);
  const [novaTarefa, setNovaTarefa] = useState("");

  const filterTabs = [{ id:"todos", label:"Todos" }, ...STATUS_ORDER.map(s=>({ id:s, label:STATUS_CFG[s].label }))];
  const filtered = filter==="todos" ? leads : leads.filter(l=>l.status===filter);

  const metrics = {
    total: leads.length,
    novos: leads.filter(l=>l.status==="novo").length,
    fechados: leads.filter(l=>l.status==="fechado").length,
    emObra: leads.filter(l=>l.status==="em_obra").length,
  };

  const addLead = () => {
    if (!newLead.name) return;
    const id = Date.now();
    const today = new Date().toLocaleDateString("pt-BR",{ day:"2-digit", month:"2-digit" });
    setLeads(p=>[...p,{ ...newLead, id, status:"novo", date:today }]);
    setNewLead({ name:"", phone:"", city:"Maringá", service:"", value:"", obs:"" });
    setShowNew(false);
  };

  const deleteLead = (id) => {
    setLeads(p=>p.filter(l=>l.id!==id));
    setSelected(null);
    setEditMode(false);
    setConfirmDelete(null);
  };

  const startEdit = (lead) => {
    setEditData({ ...lead });
    setEditMode(true);
  };

  const saveEdit = () => {
    setLeads(p=>p.map(l=>l.id===editData.id ? { ...editData } : l));
    setSelected({ ...editData });
    setEditMode(false);
  };

  const addTarefa = () => {
    if (!novaTarefa.trim()) return;
    setTarefas(p=>[...p,{ id:Date.now(), texto:novaTarefa, feito:false, prioridade:"media" }]);
    setNovaTarefa("");
  };

  const receitaPrevista = leads.filter(l=>["fechado","em_obra","concluido"].includes(l.status))
    .reduce((acc,l)=>{ const n=parseFloat(l.value?.replace(/[^\d,]/g,"").replace(",",".")||0); return acc+n; },0);
  const receitaRealizada = leads.filter(l=>l.status==="concluido")
    .reduce((acc,l)=>{ const n=parseFloat(l.value?.replace(/[^\d,]/g,"").replace(",",".")||0); return acc+n; },0);

  const tabStyle = (t) => ({
    padding:"10px 20px", border:"none", borderBottom:`2px solid ${tab===t?C.orange:"transparent"}`,
    background:"transparent", color:tab===t?C.orange:C.grayMid, fontSize:14, fontWeight:tab===t?600:400, cursor:"pointer",
  });

  // Painel de detalhe — modo visualização ou edição
  const LeadDetail = () => {
    if (!selected) return null;
    const cfg = STATUS_CFG[selected.status];
    if (editMode && editData) {
      return (
        <div style={{ background:C.white, borderRadius:4, padding:"24px", alignSelf:"start", position:"sticky", top:20, border:`1px solid ${C.orange}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <h3 className="serif" style={{ fontSize:18, fontWeight:600 }}>Editando Lead</h3>
            <button onClick={()=>setEditMode(false)} style={{ background:"none", border:"none", fontSize:20, color:C.grayMid, cursor:"pointer" }}>×</button>
          </div>
          <div style={{ display:"grid", gap:12, marginBottom:16 }}>
            <Input label="Nome completo" value={editData.name} onChange={e=>setEditData(p=>({...p,name:e.target.value}))} placeholder="Nome completo"/>
            <Input label="WhatsApp" value={editData.phone} onChange={e=>setEditData(p=>({...p,phone:e.target.value}))} placeholder="(44) 99999-9999"/>
            <Input label="Cidade" value={editData.city} onChange={e=>setEditData(p=>({...p,city:e.target.value}))} placeholder="Maringá"/>
            <Input label="Serviço" value={editData.service} onChange={e=>setEditData(p=>({...p,service:e.target.value}))} placeholder="Ex: Sanca + LED"/>
            <Input label="Valor Estimado" value={editData.value} onChange={e=>setEditData(p=>({...p,value:e.target.value}))} placeholder="Ex: R$ 3.500"/>
            <Input label="Observações" value={editData.obs} onChange={e=>setEditData(p=>({...p,obs:e.target.value}))} placeholder="Detalhes do projeto" rows={3}/>
            <div>
              <div style={{ fontSize:12, fontWeight:500, color:C.grayDark, marginBottom:8 }}>Status</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {STATUS_ORDER.map(s=>{
                  const c=STATUS_CFG[s];
                  return (
                    <button key={s} onClick={()=>setEditData(p=>({...p,status:s}))}
                      style={{ fontSize:11, fontWeight:600, padding:"5px 10px", borderRadius:12, border:`1px solid ${editData.status===s?c.color:C.grayBorder}`, background:editData.status===s?c.bg:C.white, color:editData.status===s?c.color:C.grayMid, cursor:"pointer" }}>
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div style={{ display:"grid", gap:8 }}>
            <Btn small full onClick={saveEdit}>✓ Salvar Alterações</Btn>
            <Btn small full variant="outline" onClick={()=>setEditMode(false)}>Cancelar</Btn>
          </div>
        </div>
      );
    }
    return (
      <div style={{ background:C.white, borderRadius:4, padding:"24px", alignSelf:"start", position:"sticky", top:20 }}>
        {/* Confirm delete */}
        {confirmDelete && (
          <div style={{ background:"#FFF0F0", border:"1px solid #E24B4A", borderRadius:4, padding:"16px", marginBottom:16 }}>
            <div style={{ fontSize:13, fontWeight:600, color:"#A32D2D", marginBottom:10 }}>Excluir este lead?</div>
            <div style={{ fontSize:12, color:"#A32D2D", marginBottom:14 }}>Esta ação não pode ser desfeita.</div>
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={()=>deleteLead(selected.id)}
                style={{ flex:1, padding:"8px", background:"#E24B4A", color:"#fff", border:"none", borderRadius:3, fontSize:12, fontWeight:600, cursor:"pointer" }}>
                Sim, excluir
              </button>
              <button onClick={()=>setConfirmDelete(null)}
                style={{ flex:1, padding:"8px", background:C.white, color:C.grayMid, border:`1px solid ${C.grayBorder}`, borderRadius:3, fontSize:12, cursor:"pointer" }}>
                Cancelar
              </button>
            </div>
          </div>
        )}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h3 className="serif" style={{ fontSize:18, fontWeight:600 }}>Detalhes</h3>
          <button onClick={()=>{ setSelected(null); setEditMode(false); setConfirmDelete(null); }} style={{ background:"none", border:"none", fontSize:20, color:C.grayMid, cursor:"pointer" }}>×</button>
        </div>
        <div style={{ width:48, height:48, background:C.orange, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", color:C.white, fontWeight:700, fontSize:18, marginBottom:12 }}>
          {selected.name.charAt(0)}
        </div>
        <h4 style={{ fontSize:16, fontWeight:600, marginBottom:3 }}>{selected.name}</h4>
        <div style={{ fontSize:12, color:C.orange, marginBottom:16 }}>{selected.phone}</div>
        {[["Cidade",selected.city],["Serviço",selected.service],["Valor",selected.value],["Observações",selected.obs]].map(([l,v])=>(
          <div key={l} style={{ borderBottom:`1px solid ${C.grayLight}`, padding:"10px 0" }}>
            <div style={{ fontSize:10, fontWeight:600, letterSpacing:1, textTransform:"uppercase", color:C.grayMid, marginBottom:3 }}>{l}</div>
            <div style={{ fontSize:13 }}>{v||"—"}</div>
          </div>
        ))}
        <div style={{ marginTop:16 }}>
          <div style={{ fontSize:10, fontWeight:600, letterSpacing:1, textTransform:"uppercase", color:C.grayMid, marginBottom:8 }}>Status</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
            {STATUS_ORDER.map(s=>{
              const c=STATUS_CFG[s];
              return (
                <button key={s} onClick={()=>{ setLeads(ls=>ls.map(l=>l.id===selected.id?{...l,status:s}:l)); setSelected({...selected,status:s}); }}
                  style={{ fontSize:10, fontWeight:600, padding:"4px 9px", borderRadius:10, border:`1px solid ${selected.status===s?c.color:C.grayBorder}`, background:selected.status===s?c.bg:C.white, color:selected.status===s?c.color:C.grayMid, cursor:"pointer" }}>
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ marginTop:16, display:"grid", gap:8 }}>
          <Btn small full onClick={()=>startEdit(selected)}>✏️ Editar Lead</Btn>
          <Btn small full onClick={()=>window.open(`https://wa.me/55${selected.phone.replace(/\D/g,"")}?text=Olá%20${encodeURIComponent(selected.name)},%20aqui%20é%20da%20Concept%20Gesso!`)}>💬 WhatsApp</Btn>
          <button onClick={()=>setConfirmDelete(true)}
            style={{ width:"100%", padding:"7px", background:"transparent", color:"#E24B4A", border:`1px solid #E24B4A`, borderRadius:3, fontSize:12, fontWeight:500, cursor:"pointer" }}>
            🗑 Excluir Lead
          </button>
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight:"100vh", background:C.grayLight }}>
      {/* Header */}
      <div style={{ background:C.white, borderBottom:`1px solid ${C.grayBorder}`, padding:"20px 32px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <div>
          <h1 className="serif" style={{ fontSize:26, fontWeight:700 }}>Painel Administrativo</h1>
          <p style={{ fontSize:13, color:C.grayMid, marginTop:2 }}>Gestão de leads, obras e financeiro · Concept Gesso</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <Btn small variant="ghost" onClick={()=>{ setShowNew(true); setTab("leads"); }}>+ Novo Lead</Btn>
          <Btn small onClick={()=>{
            const csv = ["Nome,Telefone,Cidade,Serviço,Valor,Status,Data",...leads.map(l=>`${l.name},${l.phone},${l.city},${l.service},${l.value},${STATUS_CFG[l.status].label},${l.date}`)].join("\n");
            const a = document.createElement("a"); a.href="data:text/csv;charset=utf-8,"+encodeURIComponent(csv); a.download="leads-concept-gesso.csv"; a.click();
          }}>Exportar CSV</Btn>
        </div>
      </div>

      <div style={{ padding:"24px 32px", maxWidth:1280, margin:"0 auto" }}>
        {/* Métricas */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, marginBottom:28 }} className="grid-4">
          {[
            ["Total de Leads", metrics.total, C.grayMid],
            ["Novos Leads",    metrics.novos,   C.orange],
            ["Obras Fechadas", metrics.fechados, "#1A7A4A"],
            ["Em Obra",        metrics.emObra,   "#B35900"],
          ].map(([l,v,c])=>(
            <div key={l} style={{ background:C.white, padding:"20px 22px", borderRadius:4, borderLeft:`3px solid ${c}` }}>
              <div style={{ fontSize:11, color:C.grayMid, fontWeight:500, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>{l}</div>
              <div className="serif" style={{ fontSize:36, fontWeight:700, color:c }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ background:C.white, borderRadius:"4px 4px 0 0", borderBottom:`1px solid ${C.grayBorder}`, display:"flex" }}>
          <button style={tabStyle("leads")} onClick={()=>setTab("leads")}>Leads & CRM</button>
          <button style={tabStyle("financeiro")} onClick={()=>setTab("financeiro")}>Financeiro</button>
          <button style={tabStyle("tarefas")} onClick={()=>setTab("tarefas")}>Tarefas</button>
        </div>

        {/* ── LEADS TAB ── */}
        {tab==="leads" && (
          <>
            {showNew && (
              <div style={{ background:C.white, padding:"28px 24px", borderBottom:`1px solid ${C.grayBorder}` }}>
                <h3 className="serif" style={{ fontSize:20, marginBottom:20 }}>Novo Lead</h3>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14, marginBottom:14 }} className="grid-2">
                  <Input label="Nome" value={newLead.name} onChange={e=>setNewLead(p=>({...p,name:e.target.value}))} placeholder="Nome completo"/>
                  <Input label="WhatsApp" value={newLead.phone} onChange={e=>setNewLead(p=>({...p,phone:e.target.value}))} placeholder="(44) 99999-9999"/>
                  <Input label="Cidade" value={newLead.city} onChange={e=>setNewLead(p=>({...p,city:e.target.value}))} placeholder="Maringá"/>
                  <Input label="Serviço" value={newLead.service} onChange={e=>setNewLead(p=>({...p,service:e.target.value}))} placeholder="Ex: Sanca + LED"/>
                  <Input label="Valor Estimado" value={newLead.value} onChange={e=>setNewLead(p=>({...p,value:e.target.value}))} placeholder="Ex: R$ 3.500"/>
                  <Input label="Observações" value={newLead.obs} onChange={e=>setNewLead(p=>({...p,obs:e.target.value}))} placeholder="Detalhes do projeto"/>
                </div>
                <div style={{ display:"flex", gap:10 }}>
                  <Btn small onClick={addLead}>Adicionar Lead</Btn>
                  <Btn small variant="outline" onClick={()=>setShowNew(false)}>Cancelar</Btn>
                </div>
              </div>
            )}
            <div style={{ display:"grid", gridTemplateColumns:selected?"1fr 380px":"1fr", gap:24 }}>
              <div style={{ background:C.white, borderRadius:"0 0 4px 4px", overflow:"hidden" }}>
                {/* Filtros */}
                <div style={{ padding:"14px 20px", borderBottom:`1px solid ${C.grayLight}`, display:"flex", gap:8, overflowX:"auto" }}>
                  {filterTabs.map(t=>(
                    <button key={t.id} onClick={()=>setFilter(t.id)}
                      style={{ flexShrink:0, padding:"6px 14px", borderRadius:20, border:`1px solid ${filter===t.id?C.orange:C.grayBorder}`, background:filter===t.id?C.orangePale:C.white, color:filter===t.id?C.orange:C.grayMid, fontSize:12, fontWeight:filter===t.id?600:400, cursor:"pointer" }}>
                      {t.label}
                    </button>
                  ))}
                </div>
                <table style={{ width:"100%", borderCollapse:"collapse" }}>
                  <thead>
                    <tr style={{ background:C.grayLight }}>
                      {["Cliente","Serviço","Cidade","Valor Est.","Status","Data"].map(h=>(
                        <th key={h} className="hide-mobile" style={{ padding:"12px 16px", textAlign:"left", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:1, color:C.grayMid }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((l,i)=>{
                      const cfg = STATUS_CFG[l.status];
                      return (
                        <tr key={l.id} onClick={()=>setSelected(selected?.id===l.id?null:l)}
                          style={{ borderBottom:`1px solid ${C.grayLight}`, cursor:"pointer", background:selected?.id===l.id?C.orangePale:i%2===0?C.white:"#FAFAFA" }}>
                          <td style={{ padding:"14px 16px" }}>
                            <div style={{ fontWeight:500, fontSize:14 }}>{l.name}</div>
                            <div style={{ fontSize:12, color:C.grayMid }}>{l.phone}</div>
                          </td>
                          <td className="hide-mobile" style={{ padding:"14px 16px", fontSize:13, color:C.grayDark }}>{l.service}</td>
                          <td className="hide-mobile" style={{ padding:"14px 16px", fontSize:13, color:C.grayMid }}>{l.city}</td>
                          <td style={{ padding:"14px 16px", fontWeight:600, fontSize:14, color:C.orange }}>{l.value}</td>
                          <td style={{ padding:"14px 16px" }}>
                            <span style={{ fontSize:11, fontWeight:600, padding:"4px 10px", borderRadius:12, background:cfg.bg, color:cfg.color }}>{cfg.label}</span>
                          </td>
                          <td className="hide-mobile" style={{ padding:"14px 16px", fontSize:12, color:C.grayMid }}>{l.date}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Detalhe lead */}
              {selected && <LeadDetail />}
            </div>
          </>
        )}

        {/* ── FINANCEIRO TAB ── */}
        {tab==="financeiro" && (
          <div style={{ background:C.white, borderRadius:"0 0 4px 4px", padding:"32px" }}>
            <h3 className="serif" style={{ fontSize:22, marginBottom:24 }}>Resumo Financeiro</h3>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:20, marginBottom:36 }}>
              {[
                ["Receita Prevista", `R$ ${receitaPrevista.toLocaleString("pt-BR",{minimumFractionDigits:0})}`, "#1D6FA8", "Leads fechados + em obra + concluídos"],
                ["Receita Realizada", `R$ ${receitaRealizada.toLocaleString("pt-BR",{minimumFractionDigits:0})}`, "#1A7A4A", "Obras concluídas"],
                ["Leads em Negociação", leads.filter(l=>l.status==="negociando").length, C.orange, "Potencial de fechamento"],
              ].map(([l,v,c,sub])=>(
                <div key={l} style={{ background:C.grayLight, padding:"24px 22px", borderRadius:4, borderLeft:`3px solid ${c}` }}>
                  <div style={{ fontSize:11, color:C.grayMid, fontWeight:500, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>{l}</div>
                  <div className="serif" style={{ fontSize:32, fontWeight:700, color:c, marginBottom:4 }}>{v}</div>
                  <div style={{ fontSize:12, color:C.grayMid }}>{sub}</div>
                </div>
              ))}
            </div>
            <h4 style={{ fontSize:16, fontWeight:600, marginBottom:16 }}>Obras por Status</h4>
            {STATUS_ORDER.map(s=>{
              const cnt = leads.filter(l=>l.status===s).length;
              const cfg = STATUS_CFG[s];
              if (!cnt) return null;
              return (
                <div key={s} style={{ display:"flex", alignItems:"center", gap:16, padding:"12px 0", borderBottom:`1px solid ${C.grayLight}` }}>
                  <span style={{ fontSize:12, fontWeight:600, padding:"3px 10px", borderRadius:10, background:cfg.bg, color:cfg.color, minWidth:140 }}>{cfg.label}</span>
                  <div style={{ flex:1, height:8, background:C.grayLight, borderRadius:4, overflow:"hidden" }}>
                    <div style={{ width:`${(cnt/leads.length)*100}%`, height:"100%", background:cfg.color, borderRadius:4 }}/>
                  </div>
                  <span style={{ fontSize:13, fontWeight:600, minWidth:24, textAlign:"right" }}>{cnt}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* ── TAREFAS TAB ── */}
        {tab==="tarefas" && (
          <div style={{ background:C.white, borderRadius:"0 0 4px 4px", padding:"32px" }}>
            <h3 className="serif" style={{ fontSize:22, marginBottom:24 }}>Gestão de Tarefas</h3>
            <div style={{ display:"flex", gap:10, marginBottom:24 }}>
              <input value={novaTarefa} onChange={e=>setNovaTarefa(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTarefa()}
                placeholder="Nova tarefa..."
                style={{ flex:1, padding:"12px 16px", border:`1.5px solid ${C.grayBorder}`, borderRadius:4, fontSize:15 }}/>
              <Btn onClick={addTarefa}>Adicionar</Btn>
            </div>
            {["alta","media","baixa"].map(prioridade=>{
              const lista = tarefas.filter(t=>t.prioridade===prioridade);
              if (!lista.length) return null;
              const cores = { alta:C.orange, media:"#1D6FA8", baixa:"#1A7A4A" };
              const labels = { alta:"🔴 Alta Prioridade", media:"🟡 Média Prioridade", baixa:"🟢 Baixa Prioridade" };
              return (
                <div key={prioridade} style={{ marginBottom:28 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:cores[prioridade], letterSpacing:1.5, textTransform:"uppercase", marginBottom:12 }}>{labels[prioridade]}</div>
                  {lista.map(t=>(
                    <div key={t.id} style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px", background:t.feito?C.grayLight:C.white, borderRadius:4, marginBottom:8, border:`1px solid ${t.feito?C.grayBorder:cores[prioridade]}22` }}>
                      <input type="checkbox" checked={t.feito} onChange={()=>setTarefas(p=>p.map(x=>x.id===t.id?{...x,feito:!x.feito}:x))} style={{ width:18, height:18, accentColor:C.orange, cursor:"pointer" }}/>
                      <span style={{ flex:1, fontSize:14, color:t.feito?C.grayMid:C.black, textDecoration:t.feito?"line-through":"none" }}>{t.texto}</span>
                      <button onClick={()=>setTarefas(p=>p.filter(x=>x.id!==t.id))} style={{ background:"none", border:"none", color:C.grayMid, cursor:"pointer", fontSize:18 }}>×</button>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── APP SHELL ─────────────────────────────────────────────────────────────────
export default function App() {
  // Roteamento por hash: /#/painel acessa o painel diretamente
  const getInitialPage = () => {
    const hash = window.location.hash;
    if (hash === "#/painel") return "painel";
    return "home";
  };

  const [page, setPage] = useState(getInitialPage);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (id) => {
    setPage(id);
    window.location.hash = id === "home" ? "" : `/${id}`;
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "#/painel") setPage("painel");
      else if (hash === "") setPage("home");
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Apenas itens visíveis no menu público
  const nav = [
    { id:"servicos",  label:"Serviços"  },
    { id:"portfolio", label:"Portfólio" },
    { id:"orcamento", label:"Orçamento" },
  ];

  const darkPages = ["home"];
  const isDark = darkPages.includes(page);

  const renderPage = () => {
    switch(page) {
      case "home":      return <PageHome setPage={navigate}/>;
      case "servicos":  return <PageServicos setPage={navigate}/>;
      case "portfolio": return <PagePortfolio/>;
      case "orcamento": return <PageOrcamento/>;
      case "painel":    return <PagePainel/>;
      default:          return <PageHome setPage={navigate}/>;
    }
  };

  return (
    <>
      <style>{fonts+globalCSS}</style>

      {/* NAVBAR */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:isDark?"rgba(17,17,17,0.97)":C.white, borderBottom:isDark?"none":`1px solid ${C.grayBorder}`, backdropFilter:"blur(12px)" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", padding:"0 32px", height:68, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ cursor:"pointer" }} onClick={()=>navigate("home")}>
            <Logo light={isDark}/>
          </div>
          <div className="nav-links" style={{ display:"flex", gap:4, alignItems:"center" }}>
            {nav.map(n=>(
              <button key={n.id} onClick={()=>navigate(n.id)}
                style={{
                  background: n.id==="orcamento" ? C.orange : page===n.id ? (isDark?"rgba(255,255,255,0.1)":C.orangePale) : "transparent",
                  border:"none", padding:"8px 16px", cursor:"pointer",
                  color: n.id==="orcamento" ? C.white : page===n.id ? C.orange : isDark?"rgba(255,255,255,0.75)":C.grayMid,
                  fontSize:13, fontWeight:n.id==="orcamento"?600:400, borderRadius:3, letterSpacing:0.2,
                }}>
                {n.label}
              </button>
            ))}
          </div>
          {/* Menu mobile */}
          <button className="hide-desktop" onClick={()=>setMenuOpen(!menuOpen)}
            style={{ background:"none", border:"none", fontSize:24, color:isDark?C.white:C.black, display:"none" }}>☰</button>
        </div>
      </nav>

      {/* PAGE */}
      {renderPage()}

      {/* FOOTER */}
      {page!=="painel" && (
        <footer style={{ background:C.grayDark, padding:"60px 40px 32px" }}>
          <div style={{ maxWidth:1120, margin:"0 auto" }}>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:48 }} className="footer-grid">
              <div>
                <Logo light size={26}/>
                <p style={{ fontSize:14, color:"rgba(255,255,255,0.45)", marginTop:20, lineHeight:1.85, maxWidth:280 }}>
                  Excelência em gesso decorativo, drywall e acabamentos premium para transformar seus espaços em Maringá e região.
                </p>
              </div>
              {[
                { title:"Serviços",  links:["Sancas","Drywall","Cortineiros","Iluminação LED"] },
                { title:"Empresa",   links:["Quem Somos","Portfólio","Depoimentos","FAQ"] },
                { title:"Contato",   links:["(44) 99725-3199","Maringá, PR","conceptgesso@email.com"] },
              ].map(col=>(
                <div key={col.title}>
                  <div style={{ fontWeight:600, fontSize:12, letterSpacing:2, textTransform:"uppercase", color:C.white, marginBottom:20 }}>{col.title}</div>
                  {col.links.map(l=>(
                    <div key={l} style={{ fontSize:13, color:"rgba(255,255,255,0.45)", marginBottom:10 }}>{l}</div>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
              <span style={{ fontSize:12, color:"rgba(255,255,255,0.28)" }}>© 2025 Concept Gesso. Todos os direitos reservados.</span>
              <span style={{ fontSize:12, color:"rgba(255,255,255,0.28)" }}>Maringá · Paraná · Brasil</span>
            </div>
          </div>
        </footer>
      )}

      {/* WhatsApp FAB */}
      {page!=="painel" && (
        <div style={{ position:"fixed", bottom:28, right:28, zIndex:999 }}>
          <div onClick={()=>window.open("https://wa.me/5544997253199?text=Olá!%20Gostaria%20de%20um%20orçamento%20da%20Concept%20Gesso.")}
            style={{ background:C.green, width:56, height:56, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", boxShadow:"0 4px 20px rgba(37,211,102,0.4)", fontSize:26 }}>
            💬
          </div>
        </div>
      )}
    </>
  );
}
