import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Wand2, Download, Copy, Loader2, RotateCcw, Code, Eye, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";

const GENERATE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-site`;

const BuilderPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [prompt, setPrompt] = useState((location.state as any)?.prompt || "");
  const [generatedHtml, setGeneratedHtml] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const generateSite = useCallback(async () => {
    if (!prompt.trim()) {
      toast.error("Digite uma descrição para o site.");
      return;
    }

    setIsGenerating(true);
    setGeneratedHtml("");
    setShowCode(false);

    try {
      const resp = await fetch(GENERATE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "Erro desconhecido" }));
        toast.error(err.error || "Erro ao gerar o site.");
        setIsGenerating(false);
        return;
      }

      if (!resp.body) {
        toast.error("Stream não disponível.");
        setIsGenerating(false);
        return;
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullHtml = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIndex);
          buffer = buffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              fullHtml += content;
              setGeneratedHtml(fullHtml);
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }

      // Clean up: remove markdown code fences if AI wraps them
      let cleaned = fullHtml;
      if (cleaned.includes("```html")) {
        cleaned = cleaned.replace(/```html\n?/g, "").replace(/```\n?/g, "");
      } else if (cleaned.includes("```")) {
        cleaned = cleaned.replace(/```\n?/g, "");
      }
      cleaned = cleaned.trim();
      setGeneratedHtml(cleaned);

    } catch (e) {
      console.error(e);
      toast.error("Erro de conexão. Tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  }, [prompt]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedHtml);
    setCopied(true);
    toast.success("Código copiado!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "meu-site.html";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Site baixado!");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <header className="h-14 border-b border-border flex items-center px-4 gap-4 shrink-0">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex items-center gap-2">
          <Wand2 className="w-4 h-4 text-primary" />
          <span className="font-semibold text-sm">CriaSite Builder</span>
        </div>
        <div className="flex-1" />
        {generatedHtml && (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCode(!showCode)}
              className="text-xs"
            >
              {showCode ? <Eye className="w-4 h-4 mr-1" /> : <Code className="w-4 h-4 mr-1" />}
              {showCode ? "Preview" : "Código"}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleCopy} className="text-xs">
              {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
              Copiar
            </Button>
            <Button variant="ghost" size="sm" onClick={handleDownload} className="text-xs">
              <Download className="w-4 h-4 mr-1" />
              Baixar
            </Button>
          </div>
        )}
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 lg:w-96 border-r border-border p-6 flex flex-col gap-4 shrink-0 overflow-y-auto">
          <h2 className="text-lg font-bold">Descreva seu site</h2>
          <p className="text-sm text-muted-foreground">
            Seja detalhado: tipo de site, cores, seções, estilo desejado.
          </p>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ex: Um site para uma cafeteria moderna com tons de marrom e bege, com seção de menu, sobre nós e contato..."
            className="flex-1 min-h-[150px] bg-muted/50 border border-border rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 resize-none transition-colors"
            maxLength={2000}
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{prompt.length}/2000</span>
          </div>
          <Button
            onClick={generateSite}
            disabled={isGenerating || !prompt.trim()}
            className="bg-gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Gerando...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 mr-2" />
                Gerar Site
              </>
            )}
          </Button>
          {generatedHtml && (
            <Button variant="ghost" size="sm" onClick={() => { setGeneratedHtml(""); }} className="text-xs text-muted-foreground">
              <RotateCcw className="w-3 h-3 mr-1" />
              Limpar e recomeçar
            </Button>
          )}

          {/* Quick prompts */}
          <div className="mt-4">
            <p className="text-xs font-medium text-muted-foreground mb-2">Sugestões rápidas:</p>
            <div className="flex flex-col gap-1.5">
              {[
                "Landing page para startup de tecnologia com hero animado",
                "Portfolio de fotógrafo minimalista com galeria",
                "Site de restaurante japonês elegante com menu",
                "Página de agência de marketing digital moderna",
                "Site pessoal de desenvolvedor com projetos",
              ].map((s) => (
                <button
                  key={s}
                  onClick={() => setPrompt(s)}
                  className="text-left text-xs px-3 py-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Preview area */}
        <main className="flex-1 relative bg-muted/30">
          {!generatedHtml && !isGenerating && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <Wand2 className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">
                  Seu site aparecerá aqui
                </p>
              </motion.div>
            </div>
          )}

          {isGenerating && !generatedHtml && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">Gerando seu site...</p>
              </div>
            </div>
          )}

          {generatedHtml && !showCode && (
            <iframe
              ref={iframeRef}
              srcDoc={generatedHtml}
              className="w-full h-full border-none"
              sandbox="allow-scripts allow-same-origin"
              title="Preview do site gerado"
            />
          )}

          {generatedHtml && showCode && (
            <div className="w-full h-full overflow-auto p-6">
              <pre className="text-xs font-mono text-foreground/80 whitespace-pre-wrap break-words">
                {generatedHtml}
              </pre>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BuilderPage;
