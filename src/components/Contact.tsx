import { Download, ExternalLink, Linkedin, Mail, MapPin, QrCode } from "lucide-react";
import { profile } from "../data/profile";

export function Contact() {
  return <div className="contact-panel">
    <div className="contact-copy">
      <span className="section-eyebrow">CONTATO PROFISSIONAL</span>
      <h3>Conexões em auditoria, qualidade e gestão em saúde.</h3>
      <p>Para oportunidades profissionais, projetos e networking, utilize os canais abaixo.</p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <a href={`mailto:${profile.email}`} className="contact-link"><Mail size={19}/><span><small>E-mail</small><strong>{profile.email}</strong></span></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link"><Linkedin size={19}/><span><small>LinkedIn</small><strong>Abrir perfil</strong></span><ExternalLink size={14}/></a>
        <div className="contact-link"><MapPin size={19}/><span><small>Localização</small><strong>{profile.location}</strong></span></div>
        <a href="/assets/cv-jeiza.pdf" download="cv-jeiza.pdf" className="contact-link"><Download size={19}/><span><small>Currículo</small><strong>Baixar PDF</strong></span></a>
      </div>
    </div>
    <div className="qr-panel">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#153f39] text-white"><QrCode size={22}/></span>
      <h4>Perfil digital</h4>
      <p>Aponte a câmera para abrir esta página profissional.</p>
      <img src="/assets/qr-jeiza.png" alt="QR Code para o perfil profissional de Jeiza Santos" />
      <small>jeiza.nursetec.com.br</small>
    </div>
  </div>;
}
