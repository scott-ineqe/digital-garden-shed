import {
  Download,
  Copy,
  FileImage,
  FileAudio,
  FileVideo,
  FileCode,
  MoreHorizontal,
  Check,
  FolderInput,
  Eye,
  X,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type Asset = {
  id: string;
  name: string;
  file_type: string;
  file_url: string;
  size: number;
  project_id: string | null;
  created_at: string;
  storage_path?: string;
};

export type ProjectOption = { id: string; name: string };

function formatSize(bytes: number) {
  if (!bytes) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(1)} ${units[i]}`;
}

const IMAGE_EXT_RE = /\.(jpe?g|png|gif|webp|avif|bmp)(\?|$)/i;
const SVG_EXT_RE = /\.svg(\?|$)/i;

function checkIsSvg(asset: Pick<Asset, "file_type" | "name" | "file_url">) {
  const t = (asset.file_type || "").toLowerCase();
  return (
    t.includes("svg") ||
    SVG_EXT_RE.test(asset.name) ||
    SVG_EXT_RE.test(asset.file_url)
  );
}

function checkIsRasterImage(asset: Pick<Asset, "file_type" | "name" | "file_url">) {
  const t = (asset.file_type || "").toLowerCase();
  return (
    t.startsWith("image/") ||
    ["jpg", "jpeg", "png", "gif", "webp", "image"].includes(t) ||
    IMAGE_EXT_RE.test(asset.name) ||
    IMAGE_EXT_RE.test(asset.file_url)
  );
}

function getKind(asset: Asset) {
  const t = (asset.file_type || "").toLowerCase();
  if (checkIsSvg(asset)) return { label: "SVG", icon: FileCode };
  if (checkIsRasterImage(asset)) return { label: "Image", icon: FileImage };
  if (t.startsWith("audio/")) return { label: "Audio", icon: FileAudio };
  if (t.startsWith("video/")) return { label: "Video", icon: FileVideo };
  return { label: "File", icon: FileImage };
}

async function blobToPng(blob: Blob): Promise<Blob> {
  if (blob.type === "image/png") return blob;

  const objectUrl = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Failed to decode image"));
      el.src = objectUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable");
    ctx.drawImage(img, 0, 0);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((pngBlob) => {
        if (pngBlob) resolve(pngBlob);
        else reject(new Error("Failed to convert image to PNG"));
      }, "image/png");
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function AssetCard({
  asset,
  projects,
  onChanged,
}: {
  asset: Asset;
  projects: ProjectOption[];
  onChanged?: () => void;
}) {
  const kind = getKind(asset);
  const Icon = kind.icon;
  const isSvg = checkIsSvg(asset);
  const isImage = isSvg || checkIsRasterImage(asset);
  const isAudio = (asset.file_type || "").toLowerCase().startsWith("audio/");
  const isVideo = (asset.file_type || "").toLowerCase().startsWith("video/");
  const canCopy = isImage;

  const [busy, setBusy] = useState(false);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const markCopied = (message: string) => {
    setCopied(true);
    toast.success(message);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopy = async () => {
    if (!navigator.clipboard) {
      toast.error("Clipboard access is not supported in this browser");
      return;
    }

    setCopying(true);
    try {
      if (isSvg) {
        const svgTextPromise = fetch(asset.file_url).then(async (res) => {
          if (!res.ok) throw new Error("Failed to fetch SVG");
          return (await res.text()).trim();
        });

        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              "text/plain": svgTextPromise.then(
                (text) => new Blob([text], { type: "text/plain" })
              ),
            }),
          ]);
        } catch {
          const svgText = await svgTextPromise;
          await navigator.clipboard.writeText(svgText);
        }

        markCopied("SVG copied — paste directly into Illustrator");
      } else {
        const pngBlobPromise = fetch(asset.file_url).then(async (res) => {
          if (!res.ok) throw new Error("Failed to fetch image");
          const blob = await res.blob();
          return blobToPng(blob);
        });

        try {
          await navigator.clipboard.write([
            new ClipboardItem({ "image/png": pngBlobPromise }),
          ]);
        } catch {
          const pngBlob = await pngBlobPromise;
          await navigator.clipboard.write([
            new ClipboardItem({ "image/png": pngBlob }),
          ]);
        }

        markCopied("Image copied to clipboard");
      }
    } catch (err) {
      console.error(err);
      toast.error("Could not copy asset to clipboard");
    } finally {
      setCopying(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    if (asset.storage_path) {
      await supabase.storage.from("assets").remove([asset.storage_path]);
    }
    const { error } = await supabase.from("assets").delete().eq("id", asset.id);
    setBusy(false);
    setConfirmOpen(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Asset deleted");
    onChanged?.();
  };

  const handleDownload = async () => {
    try {
      const res = await fetch(asset.file_url);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = asset.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      window.open(asset.file_url, "_blank");
    }
  };

  const moveTo = async (projectId: string | null) => {
    if (projectId === asset.project_id) return;
    setBusy(true);
    const { error } = await supabase
      .from("assets")
      .update({ project_id: projectId })
      .eq("id", asset.id);
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(projectId ? "Moved to project" : "Removed from project");
    onChanged?.();
  };

  return (
    <div className="glass rounded-2xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:shadow-[var(--shadow-glow)]">
      <div className="aspect-video bg-black/20 flex items-center justify-center relative overflow-hidden">
        {isImage ? (
          <img src={asset.file_url} alt={asset.name} className="w-full h-full object-cover" />
        ) : isVideo ? (
          <video src={asset.file_url} className="w-full h-full object-cover" muted />
        ) : isAudio ? (
          <div className="flex flex-col items-center gap-3 p-4 w-full">
            <Icon className="w-10 h-10 text-primary" />
            <audio controls src={asset.file_url} className="w-full max-w-full" />
          </div>
        ) : (
          <Icon className="w-12 h-12 text-muted-foreground" />
        )}
        <span className="absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded-full glass-strong">
          {kind.label}
        </span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => setPreviewOpen(true)}
            className="w-8 h-8 rounded-full glass-strong flex items-center justify-center hover:bg-aurora hover:text-primary-foreground transition"
            aria-label="Preview asset"
          >
            <Eye className="w-4 h-4" />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger
              disabled={busy}
              className="w-8 h-8 rounded-full glass-strong flex items-center justify-center hover:bg-aurora hover:text-primary-foreground transition disabled:opacity-50"
              aria-label="Asset options"
            >
              <MoreHorizontal className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-strong border-glass-border min-w-56">
              <DropdownMenuLabel className="flex items-center gap-2">
                <FolderInput className="w-4 h-4" /> Move to project
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => moveTo(null)} className="cursor-pointer">
                <span className="flex-1">No project</span>
                {asset.project_id === null && <Check className="w-4 h-4" />}
              </DropdownMenuItem>
              {projects.length > 0 && <DropdownMenuSeparator />}
              {projects.map((p) => (
                <DropdownMenuItem
                  key={p.id}
                  onClick={() => moveTo(p.id)}
                  className="cursor-pointer"
                >
                  <span className="flex-1 truncate">{p.name}</span>
                  {asset.project_id === p.id && <Check className="w-4 h-4" />}
                </DropdownMenuItem>
              ))}
              {projects.length === 0 && (
                <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                  No projects yet — create one in the Upload tab
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="glass-strong border-glass-border max-w-4xl p-0 overflow-hidden [&>button]:hidden">
          <DialogTitle className="sr-only">{asset.name}</DialogTitle>
          <div className="flex items-center justify-between px-5 py-3 border-b border-glass-border">
            <div className="min-w-0">
              <p className="font-medium truncate">{asset.name}</p>
              <p className="text-xs text-muted-foreground">
                {kind.label} · {formatSize(asset.size)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {canCopy && (
                <button
                  onClick={handleCopy}
                  disabled={copying}
                  className="flex items-center gap-2 rounded-xl glass-strong hover:bg-aurora hover:text-primary-foreground transition px-3 py-1.5 text-sm disabled:opacity-50"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              )}
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-xl glass-strong hover:bg-aurora hover:text-primary-foreground transition px-3 py-1.5 text-sm"
              >
                <Download className="w-4 h-4" /> Download
              </button>
              <button
                onClick={() => setPreviewOpen(false)}
                className="w-8 h-8 rounded-full glass-strong flex items-center justify-center hover:bg-aurora hover:text-primary-foreground transition"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="bg-black/40 flex items-center justify-center min-h-[50vh] max-h-[75vh] p-4">
            {isImage ? (
              <img src={asset.file_url} alt={asset.name} className="max-w-full max-h-[70vh] object-contain" />
            ) : isVideo ? (
              <video src={asset.file_url} controls autoPlay className="max-w-full max-h-[70vh]" />
            ) : isAudio ? (
              <div className="flex flex-col items-center gap-6 w-full max-w-md">
                <Icon className="w-20 h-20 text-primary" />
                <audio controls autoPlay src={asset.file_url} className="w-full" />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <Icon className="w-16 h-16" />
                <p className="text-sm">No preview available</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <div className="p-4">
        <h3 className="font-medium truncate">{asset.name}</h3>
        <p className="text-xs text-muted-foreground mt-1">{formatSize(asset.size)}</p>
        <div className="mt-3 flex gap-2">
          {canCopy && (
            <button
              onClick={handleCopy}
              disabled={copying}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl glass-strong hover:bg-aurora hover:text-primary-foreground transition-all py-2 text-sm font-medium disabled:opacity-50"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          )}
          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl glass-strong hover:bg-aurora hover:text-primary-foreground transition-all py-2 text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
          <button
            onClick={() => setConfirmOpen(true)}
            disabled={busy}
            aria-label="Delete asset"
            className="flex items-center justify-center rounded-xl glass-strong hover:bg-destructive hover:text-destructive-foreground transition-all px-3 py-2 text-sm font-medium disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="glass-strong border-glass-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this asset?</AlertDialogTitle>
            <AlertDialogDescription>
              "{asset.name}" will be permanently removed. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={busy}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={busy}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {busy ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}