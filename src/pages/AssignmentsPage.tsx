import { PageHeader } from "@/components/PageComponents";
import { useState, useRef } from "react";
import { Upload, Search, Plus, FileText, Clock, CheckCircle2, AlertCircle, Calendar, Paperclip, Video, Mic, Image, X, AlertTriangle, Eye, Download } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MAX_VIDEO_MB = 100;
const MAX_AUDIO_MB = 20;
const MAX_IMAGE_MB = 10;
const ALLOWED_VIDEO = ["video/mp4", "video/webm", "video/quicktime"];
const ALLOWED_AUDIO = ["audio/mpeg", "audio/wav", "audio/ogg", "audio/webm"];
const ALLOWED_IMAGE = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_W = 4096;
const MAX_IMAGE_H = 4096;
const MIN_IMAGE_W = 200;
const MIN_IMAGE_H = 200;

interface UploadFile {
  name: string;
  type: string;
  size: number;
  preview?: string;
  error?: string;
  dimensions?: { w: number; h: number };
}

const assignments = [
  { id: 1, title: "Projecto de Programação - Calculadora", subject: "Programação I", deadline: "2025-04-15", status: "Aberto", submissions: 18, total: 42, type: "Projecto", allowVideo: true, allowAudio: true, allowImage: true },
  { id: 2, title: "Exercícios Cap. 3 - Matrizes", subject: "Álgebra Linear", deadline: "2025-04-10", status: "Aberto", submissions: 30, total: 38, type: "Exercício", allowVideo: false, allowAudio: false, allowImage: true },
  { id: 3, title: "Relatório de Laboratório - Circuitos", subject: "Física I", deadline: "2025-04-05", status: "Encerrado", submissions: 35, total: 35, type: "Relatório", allowVideo: true, allowAudio: true, allowImage: true },
  { id: 4, title: "Estudo de Caso - Empresa X", subject: "Contabilidade Geral", deadline: "2025-04-20", status: "Aberto", submissions: 12, total: 50, type: "Trabalho", allowVideo: false, allowAudio: true, allowImage: true },
  { id: 5, title: "Análise Jurídica - Art. 45º", subject: "Direito Constitucional", deadline: "2025-03-28", status: "Encerrado", submissions: 52, total: 55, type: "Trabalho", allowVideo: false, allowAudio: false, allowImage: false },
  { id: 6, title: "Apresentação em Vídeo - Pitch", subject: "Gestão de Empresas", deadline: "2025-04-22", status: "Aberto", submissions: 5, total: 45, type: "Vídeo", allowVideo: true, allowAudio: false, allowImage: false },
];

const mySubmissions = [
  { title: "Projecto de Programação - Calculadora", subject: "Programação I", submitted: "2025-04-08", grade: null, status: "Submetido", files: ["calculadora.zip"] },
  { title: "Exercícios Cap. 3 - Matrizes", subject: "Álgebra Linear", submitted: null, grade: null, status: "Pendente", files: [] },
  { title: "Relatório de Laboratório - Circuitos", subject: "Física I", submitted: "2025-04-02", grade: "16/20", status: "Avaliado", files: ["relatorio.pdf", "foto_circuito.jpg"] },
  { title: "Apresentação em Vídeo - Pitch", subject: "Gestão de Empresas", submitted: null, grade: null, status: "Pendente", files: [] },
];

export default function AssignmentsPage() {
  const [search, setSearch] = useState("");
  const [submitting, setSubmitting] = useState<number | null>(null);
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = assignments.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()) || a.subject.toLowerCase().includes(search.toLowerCase()));

  const validateFile = (file: File): Promise<UploadFile> => {
    return new Promise((resolve) => {
      const entry: UploadFile = { name: file.name, type: file.type, size: file.size };

      // Video
      if (file.type.startsWith("video/")) {
        if (!ALLOWED_VIDEO.includes(file.type)) { entry.error = "Formato de vídeo não suportado (use MP4, WebM)"; return resolve(entry); }
        if (file.size > MAX_VIDEO_MB * 1024 * 1024) { entry.error = `Vídeo excede ${MAX_VIDEO_MB}MB`; return resolve(entry); }
        return resolve(entry);
      }

      // Audio
      if (file.type.startsWith("audio/")) {
        if (!ALLOWED_AUDIO.includes(file.type)) { entry.error = "Formato de áudio não suportado (use MP3, WAV)"; return resolve(entry); }
        if (file.size > MAX_AUDIO_MB * 1024 * 1024) { entry.error = `Áudio excede ${MAX_AUDIO_MB}MB`; return resolve(entry); }
        return resolve(entry);
      }

      // Image
      if (file.type.startsWith("image/")) {
        if (!ALLOWED_IMAGE.includes(file.type)) { entry.error = "Formato de imagem não suportado (use JPG, PNG, WebP)"; return resolve(entry); }
        if (file.size > MAX_IMAGE_MB * 1024 * 1024) { entry.error = `Imagem excede ${MAX_IMAGE_MB}MB`; return resolve(entry); }
        const img = new window.Image();
        img.onload = () => {
          entry.dimensions = { w: img.width, h: img.height };
          if (img.width > MAX_IMAGE_W || img.height > MAX_IMAGE_H) entry.error = `Imagem muito grande (máx ${MAX_IMAGE_W}x${MAX_IMAGE_H}px)`;
          else if (img.width < MIN_IMAGE_W || img.height < MIN_IMAGE_H) entry.error = `Imagem muito pequena (mín ${MIN_IMAGE_W}x${MIN_IMAGE_H}px)`;
          entry.preview = img.src;
          resolve(entry);
        };
        img.onerror = () => { entry.error = "Erro ao ler imagem"; resolve(entry); };
        img.src = URL.createObjectURL(file);
        return;
      }

      // Other
      resolve(entry);
    });
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setUploadError(null);
    const validated: UploadFile[] = [];
    for (const f of Array.from(files)) {
      validated.push(await validateFile(f));
    }
    setUploadFiles(prev => [...prev, ...validated]);
  };

  const removeFile = (idx: number) => {
    setUploadFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getTypeIcon = (type: string) => {
    if (type.startsWith("video/")) return <Video className="w-4 h-4 text-info" />;
    if (type.startsWith("audio/")) return <Mic className="w-4 h-4 text-warning" />;
    if (type.startsWith("image/")) return <Image className="w-4 h-4 text-success" />;
    return <FileText className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Trabalhos" description="Submissão e avaliação de trabalhos académicos com suporte multimédia">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-elevated">
          <Plus className="w-4 h-4" /> Criar Trabalho
        </button>
      </PageHeader>

      <Tabs defaultValue="all">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="all"><FileText className="w-4 h-4 mr-1.5" />Todos</TabsTrigger>
          <TabsTrigger value="my"><Upload className="w-4 h-4 mr-1.5" />Minhas Submissões</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar trabalhos..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <div key={a.id} className="bg-card border border-border rounded-xl shadow-card hover:shadow-elevated transition-all overflow-hidden">
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${a.status === "Aberto" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{a.status}</span>
                    <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-semibold">{a.type}</span>
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-sm mb-1">{a.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{a.subject}</p>

                  {/* Accepted formats */}
                  <div className="flex gap-1.5 mb-3">
                    {a.allowVideo && <span className="px-1.5 py-0.5 rounded bg-info/10 text-info text-[10px] font-medium flex items-center gap-0.5"><Video className="w-3 h-3" />Vídeo</span>}
                    {a.allowAudio && <span className="px-1.5 py-0.5 rounded bg-warning/10 text-warning text-[10px] font-medium flex items-center gap-0.5"><Mic className="w-3 h-3" />Áudio</span>}
                    {a.allowImage && <span className="px-1.5 py-0.5 rounded bg-success/10 text-success text-[10px] font-medium flex items-center gap-0.5"><Image className="w-3 h-3" />Imagem</span>}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" /> Prazo: {a.deadline}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{a.submissions}/{a.total} submissões</span>
                      <span className="text-xs font-semibold text-primary">{Math.round(a.submissions / a.total * 100)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="h-1.5 rounded-full gradient-primary" style={{ width: `${a.submissions / a.total * 100}%` }} />
                    </div>
                  </div>
                </div>

                {a.status === "Aberto" && (
                  <div className="border-t border-border p-3">
                    {submitting === a.id ? (
                      <div className="space-y-3">
                        {/* Upload area */}
                        <div
                          onClick={() => fileRef.current?.click()}
                          className="border-2 border-dashed border-border rounded-xl p-4 text-center cursor-pointer hover:border-primary/40 hover:bg-primary/5 transition-colors"
                        >
                          <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
                          <p className="text-xs text-muted-foreground">Arraste ficheiros ou clique para selecionar</p>
                          <p className="text-[10px] text-muted-foreground mt-1">
                            {a.allowVideo && `Vídeo ≤${MAX_VIDEO_MB}MB`}{a.allowVideo && (a.allowAudio || a.allowImage) && " · "}
                            {a.allowAudio && `Áudio ≤${MAX_AUDIO_MB}MB`}{a.allowAudio && a.allowImage && " · "}
                            {a.allowImage && `Imagem ≤${MAX_IMAGE_MB}MB (${MIN_IMAGE_W}x${MIN_IMAGE_H} - ${MAX_IMAGE_W}x${MAX_IMAGE_H}px)`}
                          </p>
                        </div>
                        <input ref={fileRef} type="file" multiple accept={[
                          ...(a.allowVideo ? ALLOWED_VIDEO : []),
                          ...(a.allowAudio ? ALLOWED_AUDIO : []),
                          ...(a.allowImage ? ALLOWED_IMAGE : []),
                          "application/pdf", ".zip", ".doc", ".docx"
                        ].join(",")} onChange={handleFileSelect} className="hidden" />

                        {/* File list */}
                        {uploadFiles.length > 0 && (
                          <div className="space-y-1.5">
                            {uploadFiles.map((f, i) => (
                              <div key={i} className={`flex items-center gap-2 p-2 rounded-lg text-xs ${f.error ? 'bg-destructive/5 border border-destructive/20' : 'bg-muted/50 border border-border'}`}>
                                {getTypeIcon(f.type)}
                                <div className="flex-1 min-w-0">
                                  <p className="truncate text-foreground font-medium">{f.name}</p>
                                  <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">{formatSize(f.size)}</span>
                                    {f.dimensions && <span className="text-muted-foreground">{f.dimensions.w}×{f.dimensions.h}px</span>}
                                  </div>
                                  {f.error && <p className="text-destructive text-[10px] flex items-center gap-1 mt-0.5"><AlertTriangle className="w-3 h-3" />{f.error}</p>}
                                </div>
                                <button onClick={() => removeFile(i)} className="p-1 rounded hover:bg-muted transition-colors flex-shrink-0">
                                  <X className="w-3.5 h-3.5 text-muted-foreground" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex gap-2">
                          <button onClick={() => { setSubmitting(null); setUploadFiles([]); }} className="flex-1 py-2 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-muted transition-colors">
                            Cancelar
                          </button>
                          <button disabled={uploadFiles.length === 0 || uploadFiles.some(f => f.error)} className="flex-1 py-2 rounded-lg gradient-primary text-primary-foreground text-xs font-medium disabled:opacity-40 flex items-center justify-center gap-1">
                            <Upload className="w-3.5 h-3.5" /> Submeter
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button onClick={() => { setSubmitting(a.id); setUploadFiles([]); }} className="w-full py-2 rounded-lg border border-primary text-primary text-xs font-medium hover:bg-primary/5 transition-colors flex items-center justify-center gap-1.5">
                        <Paperclip className="w-3.5 h-3.5" /> Submeter Trabalho
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my" className="space-y-3">
          {mySubmissions.map((s, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-4 shadow-card flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${s.status === "Avaliado" ? "bg-success/10" : s.status === "Submetido" ? "bg-primary/10" : "bg-warning/10"}`}>
                {s.status === "Avaliado" ? <CheckCircle2 className="w-5 h-5 text-success" /> : s.status === "Submetido" ? <FileText className="w-5 h-5 text-primary" /> : <AlertCircle className="w-5 h-5 text-warning" />}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground truncate">{s.title}</h4>
                <p className="text-xs text-muted-foreground">{s.subject}</p>
                {s.files.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {s.files.map((f, j) => (
                      <span key={j} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-muted text-[10px] text-muted-foreground">
                        <Paperclip className="w-2.5 h-2.5" />{f}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-right flex-shrink-0">
                {s.grade && <p className="text-sm font-bold text-success">{s.grade}</p>}
                <p className="text-xs text-muted-foreground">{s.submitted ? `Entregue: ${s.submitted}` : "Não submetido"}</p>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
