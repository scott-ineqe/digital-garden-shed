import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
import { createClient } from "../_libs/supabase__supabase-js.mjs";
import { ArrowUpDown, Check, ChevronDown, ChevronRight, ChevronUp, Circle, CloudUpload, Copy, Download, Ellipsis, Eye, FileCode, FileHeadphone, FileImage, FilePlay, FileType, Folder, FolderInput, FolderPlus, GripVertical, LayoutGrid, LoaderCircle, Palette, Pencil, Plus, Search, Trash2, Upload, X } from "../_libs/lucide-react.mjs";
import { Toaster as Toaster$1, toast } from "../_libs/sonner.mjs";
import { clsx, cva } from "../_libs/class-variance-authority+clsx.mjs";
import { Action, Cancel, Close, Content, Content2, Description, Description2, Overlay, Overlay2, Portal, Portal2, Root, Root2, Title, Title2 } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { twMerge } from "../_libs/tailwind-merge.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { Slot } from "../_libs/radix-ui__react-slot.mjs";
import { CheckboxItem2, Content2 as Content2$1, Item2, ItemIndicator2, Label2, Portal2 as Portal2$1, RadioItem2, Root2 as Root2$1, Separator2, SubContent2, SubTrigger2, Trigger } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { CSS, DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "../_libs/@dnd-kit/core+[...].mjs";
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "../_libs/dnd-kit__sortable.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-sZ0eT9KC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function createSupabaseClient() {
	return createClient("https://wvrygpwwafzvqtpdgtor.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2cnlncHd3YWZ6dnF0cGRndG9yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5ODk2NzksImV4cCI6MjA5MzU2NTY3OX0.FJEkC2Ql6_qTd681cWbBFkVjaTfvQE2wq8Befa8T_GU", { auth: {
		storage: typeof window !== "undefined" ? localStorage : void 0,
		persistSession: true,
		autoRefreshToken: true
	} });
}
var _supabase;
var supabase = new Proxy({}, { get(_, prop, receiver) {
	if (!_supabase) _supabase = createSupabaseClient();
	return Reflect.get(_supabase, prop, receiver);
} });
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Dialog = Root;
var DialogPortal = Portal;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = Overlay.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Content, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Close, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = Content.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = Title.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = Description.displayName;
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var AlertDialog = Root2;
var AlertDialogPortal = Portal2;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay2, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = Overlay2.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = Content2.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title2, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = Title2.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description2, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = Description2.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = Action.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cancel, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = Cancel.displayName;
var DropdownMenu = Root2$1;
var DropdownMenuTrigger = Trigger;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SubTrigger2, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = SubTrigger2.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubContent2, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = SubContent2.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal2$1, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = Content2$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = Item2.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CheckboxItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	checked,
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = CheckboxItem2.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = RadioItem2.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label2, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = Label2.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator2, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = Separator2.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
function formatSize(bytes) {
	if (!bytes) return "—";
	const units = [
		"B",
		"KB",
		"MB",
		"GB"
	];
	let i = 0;
	let n = bytes;
	while (n >= 1024 && i < units.length - 1) {
		n /= 1024;
		i++;
	}
	return `${n.toFixed(1)} ${units[i]}`;
}
var IMAGE_EXT_RE = /\.(jpe?g|png|gif|webp|avif|bmp)(\?|$)/i;
var SVG_EXT_RE = /\.svg(\?|$)/i;
function checkIsSvg(asset) {
	return (asset.file_type || "").toLowerCase().includes("svg") || SVG_EXT_RE.test(asset.name) || SVG_EXT_RE.test(asset.file_url);
}
function checkIsRasterImage(asset) {
	const t = (asset.file_type || "").toLowerCase();
	return t.startsWith("image/") || [
		"jpg",
		"jpeg",
		"png",
		"gif",
		"webp",
		"image"
	].includes(t) || IMAGE_EXT_RE.test(asset.name) || IMAGE_EXT_RE.test(asset.file_url);
}
function getKind(asset) {
	const t = (asset.file_type || "").toLowerCase();
	if (checkIsSvg(asset)) return {
		label: "SVG",
		icon: FileCode
	};
	if (checkIsRasterImage(asset)) return {
		label: "Image",
		icon: FileImage
	};
	if (t.startsWith("audio/")) return {
		label: "Audio",
		icon: FileHeadphone
	};
	if (t.startsWith("video/")) return {
		label: "Video",
		icon: FilePlay
	};
	return {
		label: "File",
		icon: FileImage
	};
}
async function blobToPng(blob) {
	if (blob.type === "image/png") return blob;
	const objectUrl = URL.createObjectURL(blob);
	try {
		const img = await new Promise((resolve, reject) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => reject(/* @__PURE__ */ new Error("Failed to decode image"));
			el.src = objectUrl;
		});
		const canvas = document.createElement("canvas");
		canvas.width = img.naturalWidth;
		canvas.height = img.naturalHeight;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Canvas context unavailable");
		ctx.drawImage(img, 0, 0);
		return await new Promise((resolve, reject) => {
			canvas.toBlob((pngBlob) => {
				if (pngBlob) resolve(pngBlob);
				else reject(/* @__PURE__ */ new Error("Failed to convert image to PNG"));
			}, "image/png");
		});
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
}
function AssetCard({ asset, projects, onChanged }) {
	const kind = getKind(asset);
	const Icon = kind.icon;
	const isSvg = checkIsSvg(asset);
	const isImage = isSvg || checkIsRasterImage(asset);
	const isAudio = (asset.file_type || "").toLowerCase().startsWith("audio/");
	const isVideo = (asset.file_type || "").toLowerCase().startsWith("video/");
	const canCopy = isImage;
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [copying, setCopying] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [previewOpen, setPreviewOpen] = (0, import_react.useState)(false);
	const [confirmOpen, setConfirmOpen] = (0, import_react.useState)(false);
	const markCopied = (message) => {
		setCopied(true);
		toast.success(message);
		setTimeout(() => setCopied(false), 2e3);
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
					await navigator.clipboard.write([new ClipboardItem({ "text/plain": svgTextPromise.then((text) => new Blob([text], { type: "text/plain" })) })]);
				} catch {
					const svgText = await svgTextPromise;
					await navigator.clipboard.writeText(svgText);
				}
				markCopied("SVG copied — paste directly into Illustrator");
			} else {
				const pngBlobPromise = fetch(asset.file_url).then(async (res) => {
					if (!res.ok) throw new Error("Failed to fetch image");
					return blobToPng(await res.blob());
				});
				try {
					await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlobPromise })]);
				} catch {
					const pngBlob = await pngBlobPromise;
					await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob })]);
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
		if (asset.storage_path) await supabase.storage.from("assets").remove([asset.storage_path]);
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
			const blob = await (await fetch(asset.file_url)).blob();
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
	const moveTo = async (projectId) => {
		if (projectId === asset.project_id) return;
		setBusy(true);
		const { error } = await supabase.from("assets").update({ project_id: projectId }).eq("id", asset.id);
		setBusy(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success(projectId ? "Moved to project" : "Removed from project");
		onChanged?.();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass rounded-2xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:shadow-[var(--shadow-glow)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "aspect-video bg-black/20 flex items-center justify-center relative overflow-hidden",
				children: [
					isImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: asset.file_url,
						alt: asset.name,
						className: "w-full h-full object-cover"
					}) : isVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						src: asset.file_url,
						className: "w-full h-full object-cover",
						muted: true
					}) : isAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3 p-4 w-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-10 h-10 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
							controls: true,
							src: asset.file_url,
							className: "w-full max-w-full"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-12 h-12 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded-full glass-strong",
						children: kind.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-3 right-3 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setPreviewOpen(true),
							className: "w-8 h-8 rounded-full glass-strong flex items-center justify-center hover:bg-aurora hover:text-primary-foreground transition",
							"aria-label": "Preview asset",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
							disabled: busy,
							className: "w-8 h-8 rounded-full glass-strong flex items-center justify-center hover:bg-aurora hover:text-primary-foreground transition disabled:opacity-50",
							"aria-label": "Asset options",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
							align: "end",
							className: "glass-strong border-glass-border min-w-56",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuLabel, {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderInput, { className: "w-4 h-4" }), " Move to project"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => moveTo(null),
									className: "cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1",
										children: "No project"
									}), asset.project_id === null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" })]
								}),
								projects.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
								projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => moveTo(p.id),
									className: "cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1 truncate",
										children: p.name
									}), asset.project_id === p.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" })]
								}, p.id)),
								projects.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									disabled: true,
									className: "text-xs text-muted-foreground",
									children: "No projects yet — create one in the Upload tab"
								})
							]
						})] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: previewOpen,
				onOpenChange: setPreviewOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "glass-strong border-glass-border max-w-4xl p-0 overflow-hidden [&>button]:hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "sr-only",
							children: asset.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-5 py-3 border-b border-glass-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium truncate",
									children: asset.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										kind.label,
										" · ",
										formatSize(asset.size)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									canCopy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: handleCopy,
										disabled: copying,
										className: "flex items-center gap-2 rounded-xl glass-strong hover:bg-aurora hover:text-primary-foreground transition px-3 py-1.5 text-sm disabled:opacity-50",
										children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" }), copied ? "Copied" : "Copy"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: handleDownload,
										className: "flex items-center gap-2 rounded-xl glass-strong hover:bg-aurora hover:text-primary-foreground transition px-3 py-1.5 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), " Download"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setPreviewOpen(false),
										className: "w-8 h-8 rounded-full glass-strong flex items-center justify-center hover:bg-aurora hover:text-primary-foreground transition",
										"aria-label": "Close preview",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-black/40 flex items-center justify-center min-h-[50vh] max-h-[75vh] p-4",
							children: isImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: asset.file_url,
								alt: asset.name,
								className: "max-w-full max-h-[70vh] object-contain"
							}) : isVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: asset.file_url,
								controls: true,
								autoPlay: true,
								className: "max-w-full max-h-[70vh]"
							}) : isAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-6 w-full max-w-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-20 h-20 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
									controls: true,
									autoPlay: true,
									src: asset.file_url,
									className: "w-full"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-3 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-16 h-16" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: "No preview available"
								})]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-medium truncate",
						children: asset.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground mt-1",
						children: formatSize(asset.size)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex gap-2",
						children: [
							canCopy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleCopy,
								disabled: copying,
								className: "flex-1 flex items-center justify-center gap-2 rounded-xl glass-strong hover:bg-aurora hover:text-primary-foreground transition-all py-2 text-sm font-medium disabled:opacity-50",
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" }), copied ? "Copied" : "Copy"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleDownload,
								className: "flex-1 flex items-center justify-center gap-2 rounded-xl glass-strong hover:bg-aurora hover:text-primary-foreground transition-all py-2 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), "Download"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setConfirmOpen(true),
								disabled: busy,
								"aria-label": "Delete asset",
								className: "flex items-center justify-center rounded-xl glass-strong hover:bg-destructive hover:text-destructive-foreground transition-all px-3 py-2 text-sm font-medium disabled:opacity-50",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmOpen,
				onOpenChange: setConfirmOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, {
					className: "glass-strong border-glass-border",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Delete this asset?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
						"\"",
						asset.name,
						"\" will be permanently removed. This action cannot be undone."
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
						disabled: busy,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						onClick: (e) => {
							e.preventDefault();
							handleDelete();
						},
						disabled: busy,
						className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
						children: busy ? "Deleting…" : "Delete"
					})] })]
				})
			})
		]
	});
}
var ACCEPTED = ".svg,.png,.jpg,.jpeg,.mp3,.mov,image/svg+xml,image/png,image/jpeg,audio/mpeg,video/quicktime";
var ALLOWED_EXT = [
	"svg",
	"png",
	"jpg",
	"jpeg",
	"mp3",
	"mov"
];
function UploadPanel({ onUploaded }) {
	const [projects, setProjects] = (0, import_react.useState)([]);
	const [selectedProject, setSelectedProject] = (0, import_react.useState)("");
	const [newName, setNewName] = (0, import_react.useState)("");
	const [newDesc, setNewDesc] = (0, import_react.useState)("");
	const [creating, setCreating] = (0, import_react.useState)(false);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const loadProjects = async () => {
		const { data } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
		setProjects(data ?? []);
	};
	(0, import_react.useEffect)(() => {
		loadProjects();
	}, []);
	const createProject = async () => {
		if (!newName.trim()) return;
		setCreating(true);
		const { data, error } = await supabase.from("projects").insert({
			name: newName.trim(),
			description: newDesc.trim() || null
		}).select().single();
		setCreating(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Project created");
		setNewName("");
		setNewDesc("");
		setSelectedProject(data.id);
		await loadProjects();
	};
	const handleFiles = async (files) => {
		if (!files || files.length === 0) return;
		setUploading(true);
		let success = 0;
		for (const file of Array.from(files)) {
			const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
			if (!ALLOWED_EXT.includes(ext)) {
				toast.error(`${file.name}: unsupported file type`);
				continue;
			}
			try {
				const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}-${file.name}`;
				const { data: uploadData, error: uploadError } = await supabase.storage.from("assets").upload(fileName, file, {
					cacheControl: "3600",
					upsert: false
				});
				if (uploadError) {
					toast.error(`Failed to upload ${file.name}: ${uploadError.message}`);
					continue;
				}
				const { data: publicUrlData } = supabase.storage.from("assets").getPublicUrl(uploadData.path);
				const file_url = publicUrlData.publicUrl;
				const { data: asset, error: dbError } = await supabase.from("assets").insert({
					name: file.name,
					file_type: file.type || `application/${ext}`,
					file_url,
					storage_path: uploadData.path,
					size: file.size,
					project_id: selectedProject || null
				}).select().single();
				if (dbError) {
					toast.error(`Failed to save asset: ${dbError.message}`);
					await supabase.storage.from("assets").remove([uploadData.path]);
					continue;
				}
				success++;
			} catch (err) {
				toast.error(`Error uploading ${file.name}`);
				console.error(err);
			}
		}
		setUploading(false);
		if (success) {
			toast.success(`Uploaded ${success} file${success > 1 ? "s" : ""}`);
			onUploaded();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid md:grid-cols-2 gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass rounded-2xl p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, { className: "w-5 h-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "Create a project"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: newName,
						onChange: (e) => setNewName(e.target.value),
						placeholder: "Project name",
						className: "w-full rounded-xl glass-strong px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: newDesc,
						onChange: (e) => setNewDesc(e.target.value),
						placeholder: "Description (optional)",
						rows: 3,
						className: "w-full rounded-xl glass-strong px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring resize-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: createProject,
						disabled: creating || !newName.trim(),
						className: "w-full bg-aurora text-primary-foreground font-medium rounded-xl py-3 hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2",
						children: [creating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, { className: "w-4 h-4" }), "Create project"]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass rounded-2xl p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-5 h-5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold",
						children: "Upload assets"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs text-muted-foreground mb-2",
					children: "Add to project (optional)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: selectedProject,
						onChange: (e) => setSelectedProject(e.target.value),
						className: "w-full rounded-xl glass-strong pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring appearance-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "— No project —"
						}), projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: p.id,
							children: p.name
						}, p.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: ACCEPTED,
						multiple: true,
						onChange: (e) => handleFiles(e.target.files),
						disabled: uploading,
						className: "hidden"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-2 border-dashed border-glass-border rounded-xl p-8 text-center cursor-pointer hover:border-primary transition glass-strong",
						children: uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: "Uploading..."
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-8 h-8 text-primary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: "Click to upload"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "SVG · PNG · JPG · MP3 · MOV"
								})
							]
						})
					})]
				})
			]
		})]
	});
}
function HexColorPanel({ onAdded, refreshKey = 0 }) {
	const [projects, setProjects] = (0, import_react.useState)([]);
	const [selectedProject, setSelectedProject] = (0, import_react.useState)("");
	const [newName, setNewName] = (0, import_react.useState)("");
	const [newDesc, setNewDesc] = (0, import_react.useState)("");
	const [hexCode, setHexCode] = (0, import_react.useState)("#000000");
	const [colorName, setColorName] = (0, import_react.useState)("");
	const [creating, setCreating] = (0, import_react.useState)(false);
	const [adding, setAdding] = (0, import_react.useState)(false);
	const loadProjects = async () => {
		const { data, error } = await supabase.from("projects").select("id, name, description").order("created_at", { ascending: false });
		if (error) {
			toast.error("Failed to load projects");
			return;
		}
		setProjects(data || []);
	};
	(0, import_react.useEffect)(() => {
		loadProjects();
	}, [refreshKey]);
	const createProject = async () => {
		if (!newName.trim()) return;
		setCreating(true);
		const { data, error } = await supabase.from("projects").insert({
			name: newName.trim(),
			description: newDesc.trim() || null
		}).select().single();
		setCreating(false);
		if (error || !data) {
			toast.error("Failed to create project");
			return;
		}
		toast.success("Project created");
		setNewName("");
		setNewDesc("");
		setSelectedProject(data.id);
		await loadProjects();
	};
	const addHexColor = async () => {
		if (!colorName.trim()) {
			toast.error("Please enter a color name");
			return;
		}
		if (!selectedProject) {
			toast.error("Please select or create a project");
			return;
		}
		setAdding(true);
		const { error } = await supabase.from("hex_colors").insert({
			name: colorName.trim(),
			hex_code: hexCode,
			project_id: selectedProject
		});
		setAdding(false);
		if (error) {
			toast.error("Failed to add color");
			return;
		}
		toast.success("Color added!");
		setColorName("");
		setHexCode("#000000");
		onAdded();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-1 md:grid-cols-2 gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass rounded-2xl p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, { className: "w-5 h-5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "New project"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: newName,
						onChange: (e) => setNewName(e.target.value),
						placeholder: "Project name...",
						className: "w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: newDesc,
						onChange: (e) => setNewDesc(e.target.value),
						placeholder: "Description (optional)...",
						className: "w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring resize-none h-20"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: createProject,
						disabled: creating,
						className: "w-full bg-aurora text-primary-foreground font-medium py-2.5 rounded-xl transition hover:shadow-[var(--shadow-glow)] disabled:opacity-50",
						children: creating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 inline mr-2 animate-spin" }), "Creating..."] }) : "Create project"
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass rounded-2xl p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-5 h-5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "Add color to project"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: selectedProject,
							onChange: (e) => setSelectedProject(e.target.value),
							className: "w-full glass rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring appearance-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Select a project..."
							}), projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: p.id,
								children: p.name
							}, p.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: colorName,
						onChange: (e) => setColorName(e.target.value),
						placeholder: "Color name (e.g., Primary Blue)...",
						className: "w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "color",
								value: hexCode,
								onChange: (e) => setHexCode(e.target.value),
								className: "w-12 h-12 rounded-full cursor-pointer border-0 p-0",
								style: { background: "none" }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: hexCode,
							onChange: (e) => {
								const val = e.target.value;
								if (val.startsWith("#") && val.length <= 7) setHexCode(val);
							},
							placeholder: "#000000",
							className: "flex-1 glass rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring font-mono"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: addHexColor,
						disabled: adding,
						className: "w-full bg-aurora text-primary-foreground font-medium py-2.5 rounded-xl transition hover:shadow-[var(--shadow-glow)] disabled:opacity-50",
						children: adding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 inline mr-2 animate-spin" }), "Adding..."] }) : "Add color"
					})
				]
			})]
		})]
	});
}
function normalizeHex(hex) {
	let h = hex.trim().replace(/^#/, "");
	if (h.length === 3) h = h.split("").map((c) => c + c).join("");
	if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
	return "#" + h.toLowerCase();
}
function srgbToLinear(c) {
	const s = c / 255;
	return s <= .03928 ? s / 12.92 : Math.pow((s + .055) / 1.055, 2.4);
}
function relativeLuminance(hex) {
	const n = normalizeHex(hex);
	const r = parseInt(n.slice(1, 3), 16);
	const g = parseInt(n.slice(3, 5), 16);
	const b = parseInt(n.slice(5, 7), 16);
	return .2126 * srgbToLinear(r) + .7152 * srgbToLinear(g) + .0722 * srgbToLinear(b);
}
function contrastRatio(a, b) {
	const la = relativeLuminance(a);
	const lb = relativeLuminance(b);
	const [hi, lo] = la > lb ? [la, lb] : [lb, la];
	return (hi + .05) / (lo + .05);
}
function rateContrast(ratio) {
	if (ratio >= 7) return "AAA";
	if (ratio >= 4.5) return "AA";
	if (ratio >= 3) return "AA Large";
	return "Fail";
}
function ratingColor(rating) {
	switch (rating) {
		case "AAA": return "bg-green-600 text-white border-green-700";
		case "AA": return "bg-emerald-600 text-white border-emerald-700";
		case "AA Large": return "bg-amber-500 text-amber-950 border-amber-600";
		case "Fail": return "bg-red-600 text-white border-red-700";
	}
}
function ContrastBadges({ hex }) {
	const rWhite = contrastRatio(hex, "#ffffff");
	const rBlack = contrastRatio(hex, "#000000");
	const ratingWhite = rateContrast(rWhite);
	const ratingBlack = rateContrast(rBlack);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-1.5 text-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			label: "White bg",
			ratio: rWhite,
			rating: ratingWhite
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			label: "Black bg",
			ratio: rBlack,
			rating: ratingBlack
		})]
	});
}
function Row({ label, ratio, rating }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-mono text-[11px] text-muted-foreground",
				children: [ratio.toFixed(2), ":1"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `px-1.5 py-0.5 rounded border text-[10px] font-medium ${ratingColor(rating)}`,
				children: rating
			})]
		})]
	});
}
function SortableProjectCard({ project, expandedProject, editingProject, editName, editDesc, saving, deleting, onEdit, onCancel, onSave, onDelete, onToggleExpand, onCopyColor, onDeleteColor, setEditName, setEditDesc }) {
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: project.id });
	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		opacity: isDragging ? .5 : 1
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: setNodeRef,
		style,
		className: "glass rounded-2xl overflow-hidden group",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between p-6 hover:bg-white/5 transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 flex-1 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						...attributes,
						...listeners,
						className: "p-1 hover:bg-white/10 rounded-lg transition cursor-grab active:cursor-grabbing flex-shrink-0",
						title: "Drag to reorder",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { className: "w-5 h-5 text-muted-foreground" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onToggleExpand(expandedProject === project.id ? "" : project.id),
						className: "flex-1 flex items-center gap-3 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "w-5 h-5 text-accent flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0",
							children: editingProject === project.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: editName,
									onChange: (e) => setEditName(e.target.value),
									onClick: (e) => e.stopPropagation(),
									placeholder: "Project name...",
									className: "w-full glass rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-ring",
									autoFocus: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: editDesc,
									onChange: (e) => setEditDesc(e.target.value),
									onClick: (e) => e.stopPropagation(),
									placeholder: "Description (optional)...",
									className: "w-full glass rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-ring"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold",
									children: project.name
								}),
								project.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: project.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-1",
									children: [
										project.colors.length,
										" color",
										project.colors.length !== 1 ? "s" : ""
									]
								})
							] })
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 ml-3",
					children: [editingProject === project.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => onSave(project.id),
						disabled: saving,
						className: "p-2 hover:bg-green-500/20 text-muted-foreground hover:text-green-400 rounded-lg transition",
						title: "Save",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onCancel,
						className: "p-2 hover:bg-white/10 text-muted-foreground hover:text-foreground rounded-lg transition",
						title: "Cancel",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => onEdit(project),
						className: "p-2 hover:bg-white/10 text-muted-foreground hover:text-foreground rounded-lg transition opacity-0 group-hover:opacity-100",
						title: "Edit project",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => onDelete(project.id),
						disabled: deleting === project.id,
						className: "p-2 hover:bg-red-500/20 text-muted-foreground hover:text-red-400 rounded-lg transition opacity-0 group-hover:opacity-100",
						title: "Delete project",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => onToggleExpand(expandedProject === project.id ? "" : project.id),
						className: "p-2 hover:bg-white/10 rounded-lg transition",
						children: expandedProject === project.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5 text-muted-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5 text-muted-foreground" })
					})]
				})]
			}),
			expandedProject === project.id && project.colors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-white/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
					children: project.colors.map((color) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white/5 rounded-lg p-4 hover:bg-white/10 transition flex flex-col group",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-4 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 rounded-lg border border-white/20 shadow-md flex-shrink-0",
									style: { backgroundColor: color.hex_code }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium truncate",
										children: color.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground font-mono mt-1",
										children: color.hex_code.toUpperCase()
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContrastBadges, { hex: color.hex_code })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => onCopyColor(color.hex_code, color.name),
									className: "flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg text-sm font-medium transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" }), "Copy"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => onDeleteColor(color.id),
									className: "p-2 hover:bg-red-500/20 text-muted-foreground hover:text-red-400 rounded-lg transition",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
								})]
							})
						]
					}, color.id))
				})
			}),
			expandedProject === project.id && project.colors.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-white/10 p-6 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "No colors in this project yet"
				})
			})
		]
	});
}
function HexColorView({ onProjectsChanged }) {
	const [projectsWithColors, setProjectsWithColors] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [expandedProject, setExpandedProject] = (0, import_react.useState)(null);
	const [editingProject, setEditingProject] = (0, import_react.useState)(null);
	const [editName, setEditName] = (0, import_react.useState)("");
	const [editDesc, setEditDesc] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
	const loadData = async () => {
		setLoading(true);
		const [{ data: projects, error: pErr }, { data: colors, error: cErr }] = await Promise.all([supabase.from("projects").select("id, name, description").order("created_at", { ascending: false }), supabase.from("hex_colors").select("id, name, hex_code, created_at, project_id").order("created_at", { ascending: false })]);
		if (pErr || cErr) {
			toast.error("Failed to load colors");
			setLoading(false);
			return;
		}
		let data = (projects || []).map((project) => ({
			...project,
			colors: (colors || []).filter((c) => c.project_id === project.id)
		}));
		const savedOrder = localStorage.getItem("projectsOrder");
		if (savedOrder) try {
			const orderIds = JSON.parse(savedOrder);
			data = data.sort((a, b) => {
				const aIndex = orderIds.indexOf(a.id);
				const bIndex = orderIds.indexOf(b.id);
				if (aIndex === -1) return 1;
				if (bIndex === -1) return -1;
				return aIndex - bIndex;
			});
		} catch (e) {}
		setProjectsWithColors(data);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, []);
	const copyToClipboard = (hex, name) => {
		navigator.clipboard.writeText(hex);
		toast.success(`Copied ${name} (${hex})`);
	};
	const deleteColor = async (colorId) => {
		const { error } = await supabase.from("hex_colors").delete().eq("id", colorId);
		if (error) {
			toast.error("Failed to delete color");
			return;
		}
		toast.success("Color deleted");
		loadData();
	};
	const startEdit = (project) => {
		setEditingProject(project.id);
		setEditName(project.name);
		setEditDesc(project.description || "");
	};
	const cancelEdit = () => {
		setEditingProject(null);
		setEditName("");
		setEditDesc("");
	};
	const saveProject = async (projectId) => {
		if (!editName.trim()) {
			toast.error("Project name is required");
			return;
		}
		setSaving(true);
		const { error } = await supabase.from("projects").update({
			name: editName.trim(),
			description: editDesc.trim() || null
		}).eq("id", projectId);
		setSaving(false);
		if (error) {
			toast.error("Failed to update project");
			return;
		}
		toast.success("Project updated");
		setEditingProject(null);
		await loadData();
		onProjectsChanged?.();
	};
	const deleteProject = async (projectId) => {
		if (!window.confirm("Delete this project and all its colors? This cannot be undone.")) return;
		setDeleting(projectId);
		const { error: colorErr } = await supabase.from("hex_colors").delete().eq("project_id", projectId);
		if (colorErr) {
			toast.error("Failed to delete project colors");
			setDeleting(null);
			return;
		}
		const { error: projErr } = await supabase.from("projects").delete().eq("id", projectId);
		setDeleting(null);
		if (projErr) {
			toast.error("Failed to delete project");
			return;
		}
		toast.success("Project deleted");
		setExpandedProject((prev) => prev === projectId ? null : prev);
		await loadData();
		onProjectsChanged?.();
	};
	const handleDragEnd = (event) => {
		const { active, over } = event;
		if (over && active.id !== over.id) {
			const oldIndex = projectsWithColors.findIndex((p) => p.id === active.id);
			const newIndex = projectsWithColors.findIndex((p) => p.id === over.id);
			const newOrder = arrayMove(projectsWithColors, oldIndex, newIndex);
			setProjectsWithColors(newOrder);
			const orderIds = newOrder.map((p) => p.id);
			localStorage.setItem("projectsOrder", JSON.stringify(orderIds));
		}
		setActiveId(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DndContext, {
		sensors,
		collisionDetection: closestCenter,
		onDragStart: (event) => setActiveId(event.active.id),
		onDragEnd: handleDragEnd,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 gap-4",
			children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "glass rounded-2xl h-48 animate-pulse" }, i))
		}) : projectsWithColors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass rounded-2xl p-12 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg font-medium",
				children: "No projects yet"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground mt-1",
				children: "Create a project and add colors in the section above."
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableContext, {
			items: projectsWithColors.map((p) => p.id),
			strategy: verticalListSortingStrategy,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4",
				children: projectsWithColors.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableProjectCard, {
					project,
					expandedProject,
					editingProject,
					editName,
					editDesc,
					saving,
					deleting,
					onEdit: startEdit,
					onCancel: cancelEdit,
					onSave: saveProject,
					onDelete: deleteProject,
					onToggleExpand: (id) => setExpandedProject(expandedProject === id ? null : id),
					onCopyColor: copyToClipboard,
					onDeleteColor: deleteColor,
					setEditName,
					setEditDesc
				}, project.id))
			})
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DragOverlay, { children: activeId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "glass rounded-2xl p-6 w-96 shadow-2xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: projectsWithColors.find((p) => p.id === activeId)?.name
			})
		}) : null })]
	});
}
function ContrastChecker() {
	const [fgInput, setFgInput] = (0, import_react.useState)("#3B82F6");
	const [bgInput, setBgInput] = (0, import_react.useState)("#FFFFFF");
	const fg = normalizeHex(fgInput);
	const bg = normalizeHex(bgInput);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass rounded-2xl p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-5 h-5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "Check two colours"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 mb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorInput, {
					label: "Foreground",
					value: fgInput,
					onChange: setFgInput,
					normalized: fg
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorInput, {
					label: "Background",
					value: bgInput,
					onChange: setBgInput,
					normalized: bg
				})]
			}),
			fg && bg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewSwatch, {
				color: fg,
				bg
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Enter valid hex codes (e.g. #3B82F6)."
			})
		]
	});
}
function ColorInput({ label, value, onChange, normalized }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-3 items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "color",
			value: normalized ?? "#000000",
			onChange: (e) => onChange(e.target.value),
			"aria-label": `Pick ${label} color`,
			className: "w-12 h-12 rounded-full cursor-pointer border-0 p-0 flex-shrink-0",
			style: { background: "none" }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "text-xs text-muted-foreground block mb-1",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "text",
				value,
				onChange: (e) => onChange(e.target.value),
				placeholder: "#3B82F6",
				"aria-label": `${label} hex code`,
				className: "w-full glass rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring font-mono"
			})]
		})]
	});
}
function PreviewSwatch({ color, bg }) {
	const ratio = contrastRatio(color, bg);
	const rating = rateContrast(ratio);
	const labelColor = contrastRatio(bg, "#000000") > contrastRatio(bg, "#ffffff") ? "#000" : "#fff";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl p-5 border border-white/10",
		style: {
			backgroundColor: bg,
			color
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-2xl font-semibold mb-2",
			children: "Aa"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm font-mono",
			style: {
				color: labelColor,
				opacity: .8
			},
			children: [
				ratio.toFixed(2),
				":1 ·",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `inline-block px-1.5 py-0.5 rounded border text-xs ${ratingColor(rating)}`,
					children: rating
				})
			]
		})]
	});
}
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function Index() {
	const [tab, setTab] = (0, import_react.useState)("view");
	const [assets, setAssets] = (0, import_react.useState)([]);
	const [projects, setProjects] = (0, import_react.useState)([]);
	const [search, setSearch] = (0, import_react.useState)("");
	const [projectFilter, setProjectFilter] = (0, import_react.useState)("all");
	const [typeFilter, setTypeFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("newest");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [hexRefresh, setHexRefresh] = (0, import_react.useState)(0);
	const [projectRefresh, setProjectRefresh] = (0, import_react.useState)(0);
	const load = async () => {
		setLoading(true);
		const [a, p] = await Promise.all([supabase.from("assets").select("*").order("created_at", { ascending: false }), supabase.from("projects").select("*").order("created_at", { ascending: false })]);
		setAssets(a.data ?? []);
		setProjects(p.data ?? []);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const filtered = (0, import_react.useMemo)(() => {
		const typeMap = {
			image: [
				"image/svg+xml",
				"image/png",
				"image/jpeg",
				"image/jpg"
			],
			svg: ["image/svg+xml"],
			png: ["image/png"],
			jpg: ["image/jpeg", "image/jpg"],
			audio: ["audio/mpeg", "audio/mp3"],
			video: ["video/quicktime", "video/mov"]
		};
		return [...assets.filter((a) => {
			if (projectFilter === "none") {
				if (a.project_id) return false;
			} else if (projectFilter !== "all" && a.project_id !== projectFilter) return false;
			if (typeFilter !== "all") {
				if (!(typeMap[typeFilter] ?? []).some((t) => a.file_type.toLowerCase().includes(t.split("/")[1]))) return false;
			}
			if (search && !a.name.toLowerCase().includes(search.toLowerCase())) return false;
			return true;
		})].sort((a, b) => {
			if (sortBy === "az") return a.name.localeCompare(b.name);
			if (sortBy === "za") return b.name.localeCompare(a.name);
			const ta = new Date(a.created_at).getTime();
			const tb = new Date(b.created_at).getTime();
			return sortBy === "newest" ? tb - ta : ta - tb;
		});
	}, [
		assets,
		projectFilter,
		typeFilter,
		sortBy,
		search
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
				theme: "dark",
				position: "top-right"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "max-w-6xl mx-auto px-6 pt-12 pb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 text-xs text-muted-foreground mb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Created by Scott Hogsett 🌭" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-4xl md:text-5xl font-semibold tracking-tight",
						children: "CVD Asset Library"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground max-w-xl",
						children: "Browse and download assets, or switch to the 'upload & projects' tab to add your own. You can also browse and add hex colours into each project."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-6xl mx-auto px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-2xl p-1.5 inline-flex gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab("view"),
							className: `flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition ${tab === "view" ? "bg-aurora text-primary-foreground shadow-[var(--shadow-glow)]" : "text-muted-foreground hover:text-foreground"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-4 h-4" }), "View assets"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab("upload"),
							className: `flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition ${tab === "upload" ? "bg-aurora text-primary-foreground shadow-[var(--shadow-glow)]" : "text-muted-foreground hover:text-foreground"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "w-4 h-4" }), "Upload & projects"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab("hex"),
							className: `flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition ${tab === "hex" ? "bg-aurora text-primary-foreground shadow-[var(--shadow-glow)]" : "text-muted-foreground hover:text-foreground"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-4 h-4" }), "Hex colors"]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "max-w-6xl mx-auto px-6 py-8",
				children: tab === "view" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row gap-3 mb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: search,
								onChange: (e) => setSearch(e.target.value),
								placeholder: "Search assets...",
								className: "w-full glass rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: projectFilter,
								onChange: (e) => setProjectFilter(e.target.value),
								className: "glass rounded-xl pl-11 pr-8 py-3 text-sm outline-none focus:ring-2 focus:ring-ring appearance-none min-w-[200px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All projects"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "none",
										children: "Unassigned"
									}),
									projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.id,
										children: p.name
									}, p.id))
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileType, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: typeFilter,
								onChange: (e) => setTypeFilter(e.target.value),
								className: "glass rounded-xl pl-11 pr-8 py-3 text-sm outline-none focus:ring-2 focus:ring-ring appearance-none min-w-[160px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All types"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "image",
										children: "Images"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "svg",
										children: "SVG"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "png",
										children: "PNG"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "jpg",
										children: "JPG"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "audio",
										children: "Audio (MP3)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "video",
										children: "Video (MOV)"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: sortBy,
								onChange: (e) => setSortBy(e.target.value),
								className: "glass rounded-xl pl-11 pr-8 py-3 text-sm outline-none focus:ring-2 focus:ring-ring appearance-none min-w-[180px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "newest",
										children: "Newest first"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "oldest",
										children: "Oldest first"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "az",
										children: "Name A → Z"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "za",
										children: "Name Z → A"
									})
								]
							})]
						})
					]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
					children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "glass rounded-2xl h-64 animate-pulse" }, i))
				}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-2xl p-12 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-medium",
						children: "No assets yet"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-1",
						children: "Switch to the Upload tab to add your first file."
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
					children: filtered.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetCard, {
						asset: a,
						projects,
						onChanged: load
					}, a.id))
				})] }) : tab === "upload" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadPanel, { onUploaded: load }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-semibold mb-4",
							children: "Add hex colors"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexColorPanel, {
							onAdded: () => setHexRefresh((prev) => prev + 1),
							refreshKey: projectRefresh
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-semibold mb-4",
							children: "Accessibility checker"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContrastChecker, {})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-semibold mb-4",
							children: "Projects & colors"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexColorView, { onProjectsChanged: () => {
							load();
							setProjectRefresh((prev) => prev + 1);
						} }, hexRefresh)] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "max-w-6xl mx-auto px-6 py-10 text-center text-xs text-muted-foreground",
				children: "Built with Lovable · Liquid glass aesthetic"
			})
		]
	});
}
export { Index as component };
