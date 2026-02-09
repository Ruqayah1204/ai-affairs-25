import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

interface VaultHeaderProps {
    totalMemories: number;
    approvedCount: number;
    pendingCount: number;
    onDownload: () => void;
    isDownloading: boolean;
    downloadProgress: number;
    hasMemories: boolean;
}

export function VaultHeader({
    totalMemories,
    approvedCount,
    pendingCount,
    onDownload,
    isDownloading,
    downloadProgress,
    hasMemories,
} : VaultHeaderProps) {
    return (
        <header className="text-center mb-8 bg-amber-100 py-8 px-4 space-y-4">
            <h1 className="font-playfair text-4xl md:text-5xl text-primary font-light mb-2">
                Your Wedding Memories
            </h1>
            <p>
                All the special moments shared by your loved ones, in one place.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-6 bg-card border border-border rounded-lg px-6 py-3">
                    <span className="text-muted-foreground">
                        <span className="font-semibold text-foreground">{totalMemories}</span> total
                    </span>
                    <span className="text-muted-foreground">
                        <span className="font-semibold text-green-600">{approvedCount}</span> in gallery
                    </span>
                    <span className="text-muted-foreground">
                        <span className="font-semibold text-orange-600">{pendingCount}</span> pending
                    </span>
                </div>
                <Button
                    onClick={onDownload}
                    disabled={!hasMemories || isDownloading}
                    className=""
                >
                    {isDownloading ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin"/>
                            Downloading ZIP... {downloadProgress}%
                        </>
                    ) : (
                        <>
                            <Download className="w-4 h-4"/>
                            Download all Memories
                        </>
                    )}
                </Button>
            </div>

            {isDownloading && (
                <div className="max-w-md mx-auto mt-4">
                    <div className="w-full bg-muted rounded-full h-2">
                        <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${downloadProgress}%` }}
                        />
                    </div>
                </div>
            )}
        </header>
    )
}