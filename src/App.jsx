import { useRef, useState } from 'react';
import {
  Activity, ArrowUp, Atom, Bot, ChevronDown, Code2, Compass, FileImage,
  FilePlus2, Globe2, ImagePlus, Menu, MessageSquare, Mic, MoreHorizontal,
  Paperclip, PanelLeftClose, Plus, Search, Send, Settings2, Sparkles,
  SquarePen, X
} from 'lucide-react';

const suggestions = [
  { icon: Code2, title: 'Crear una aplicación', text: 'Construye una web moderna con React' },
  { icon: Compass, title: 'Investigar un tema', text: 'Explora ideas y organiza información' },
  { icon: ImagePlus, title: 'Trabajar con imágenes', text: 'Prepara recursos para tu proyecto' },
  { icon: Atom, title: 'Aprender algo nuevo', text: 'Explica un concepto paso a paso' }
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([]);
  const [model, setModel] = useState('Nexus Assistant');
  const [modelOpen, setModelOpen] = useState(false);
  const [files, setFiles] = useState([]);
  const inputRef = useRef(null);
  const fileRef = useRef(null);

  function sendMessage(event) {
    event?.preventDefault();
    const value = prompt.trim();
    if (!value && files.length === 0) return;
    setMessages(current => [...current, { role: 'user', text: value || 'Archivos adjuntos', files }]);
    setPrompt('');
    setFiles([]);
  }

  function startNewChat() {
    setMessages([]);
    setPrompt('');
    setFiles([]);
  }

  function attachFiles(event) {
    const selected = Array.from(event.target.files || []);
    setFiles(current => [...current, ...selected.map(file => file.name)]);
    event.target.value = '';
  }

  return (
    <div className="app-shell">
      {sidebarOpen && <aside className="sidebar">
        <div className="brand-row">
          <div className="brand-mark"><Atom size={22} strokeWidth={2.2} /></div>
          <span className="brand-name">Nexus<span>IA</span></span>
          <button className="icon-btn sidebar-hide" aria-label="Ocultar menú" onClick={() => setSidebarOpen(false)}><PanelLeftClose size={18}/></button>
        </div>
        <button className="new-chat" onClick={startNewChat}><SquarePen size={17}/> <span>Nuevo chat</span><span className="shortcut">⌘ K</span></button>
        <div className="side-label">ESPACIO DE TRABAJO</div>
        <nav className="side-nav">
          <button className="nav-item active"><MessageSquare size={17}/> Chat</button>
          <button className="nav-item"><Code2 size={17}/> Laboratorio de código <span className="soon">PRONTO</span></button>
          <button className="nav-item"><ImagePlus size={17}/> Imágenes <span className="soon">PRONTO</span></button>
          <button className="nav-item"><Globe2 size={17}/> Explorar <span className="soon">PRONTO</span></button>
        </nav>
        <div className="side-label recent-label">RECIENTES</div>
        <div className="empty-history"><MessageSquare size={16}/><span>Tus conversaciones aparecerán aquí.</span></div>
        <div className="sidebar-bottom">
          <div className="status-card"><span className="status-dot"/><div><strong>Nexus IA</strong><small>Interfaz inicial</small></div><MoreHorizontal size={17}/></div>
          <button className="nav-item settings"><Settings2 size={17}/> Configuración</button>
        </div>
      </aside>}

      <main className="main-area">
        <header className="topbar">
          <div className="top-left">
            {!sidebarOpen && <button className="icon-btn" aria-label="Mostrar menú" onClick={() => setSidebarOpen(true)}><Menu size={19}/></button>}
            <div className="model-wrap">
              <button className="model-button" onClick={() => setModelOpen(!modelOpen)}>{model}<ChevronDown size={15}/></button>
              {modelOpen && <div className="model-menu">
                {['Nexus Assistant', 'Nexus Fast'].map(item => <button key={item} onClick={() => {setModel(item);setModelOpen(false)}}>{item}<span>{item === 'Nexus Assistant' ? 'Equilibrado' : 'Rápido'}</span></button>)}
                <p>Los modelos se conectarán en una próxima etapa.</p>
              </div>}
            </div>
          </div>
          <div className="top-actions"><span className="beta-pill"><span/> VISTA PREVIA</span><button className="icon-btn" aria-label="Más opciones"><MoreHorizontal size={20}/></button></div>
        </header>

        <section className="conversation">
          {messages.length === 0 ? <div className="welcome">
            <div className="welcome-orb"><div className="orb-core"><Atom size={34}/></div><i className="orbit orbit-one"/><i className="orbit orbit-two"/></div>
            <div className="eyebrow"><Sparkles size={13}/> TU ESPACIO DE IDEAS</div>
            <h1>¿Qué vamos a <span>crear</span> hoy?</h1>
            <p className="welcome-copy">Piensa en grande. Organiza tus ideas, explora conceptos y prepara tus próximos proyectos con Nexus.</p>
            <div className="suggestion-grid">
              {suggestions.map(({icon: Icon, title, text}) => <button className="suggestion" key={title} onClick={() => {setPrompt(title + ': ');inputRef.current?.focus()}}><span className="suggestion-icon"><Icon size={18}/></span><span className="suggestion-copy"><strong>{title}</strong><small>{text}</small></span><ArrowUp className="suggestion-arrow" size={15}/></button>)}
            </div>
          </div> : <div className="messages">
            {messages.map((message, index) => <div className="message-row" key={index}><div className="message-avatar">{message.role === 'user' ? 'TÚ' : <Bot size={17}/>}</div><div className="message-content"><strong>{message.role === 'user' ? 'Tú' : 'Nexus IA'}</strong><p>{message.text}</p>{message.files?.length > 0 && <div className="attached-list">{message.files.map(file => <span key={file}><FileImage size={14}/>{file}</span>)}</div>}</div></div>)}
            <div className="setup-note"><Activity size={16}/><span>La interfaz está lista. La conexión con un modelo de IA se configurará en una siguiente etapa.</span></div>
          </div>}
        </section>

        <div className="composer-area">
          {files.length > 0 && <div className="pending-files">{files.map(file => <span key={file}><FileImage size={14}/>{file}<button onClick={() => setFiles(current => current.filter(item => item !== file))}><X size={13}/></button></span>)}</div>}
          <form className="composer" onSubmit={sendMessage}>
            <textarea ref={inputRef} value={prompt} onChange={event => setPrompt(event.target.value)} onKeyDown={event => {if(event.key === 'Enter' && !event.shiftKey){event.preventDefault();sendMessage()}}} placeholder="Escribe tu mensaje a Nexus IA..." rows={1}/>
            <div className="composer-tools">
              <div className="tool-group">
                <button type="button" className="tool-btn" onClick={() => fileRef.current?.click()}><Paperclip size={16}/><span>Adjuntar</span></button>
                <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif,.txt,.pdf,.js,.jsx,.ts,.tsx,.html,.css,.json,.svg" multiple hidden onChange={attachFiles}/>
                <span className="tool-divider"/>
                <span className="composer-hint">Shift + Enter para nueva línea</span>
              </div>
              <div className="tool-group"><button type="button" className="tool-btn mic-btn" aria-label="Voz no disponible"><Mic size={17}/></button><button className="send-btn" type="submit" disabled={!prompt.trim() && files.length === 0} aria-label="Enviar mensaje"><ArrowUp size={18}/></button></div>
            </div>
          </form>
          <p className="disclaimer">Nexus IA puede cometer errores. Comprueba la información importante.</p>
        </div>
      </main>
    </div>
  );
}