import Image from 'next/image'
import { User, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Memory {
    id: string
    guest_name: string | null
    url: string
    is_approved: boolean
    created_at: string
}

interface MemoryCardProps {
    memory: Memory
    onToggleApproval: (id: string, currentStatus: boolean) => void
    onDownload: (url: string, filename: string) => void
}

export function VaultCard({ memory, onToggleApproval, onDownload }: MemoryCardProps) {
    const isVideo = memory.url.match(/\.(mp4|mov|avi|webm)/) || memory.url.includes('video')
  
    return (
        <div 
            className={`bg-card border-2 rounded-lg overflow-hidden hover:shadow-lg transition-all ${
                memory.is_approved 
                ? 'border-green-500/50' 
                : 'border-border'
            }`}
        >
            {/* Media */}
        <div className="relative w-full aspect-square bg-muted">
            {isVideo ? (
                <video
                    src={memory.url}
                    controls
                    className="w-full h-full object-cover"
                />
            ) : (
                <Image
                    src={memory.url}
                    alt={`Memory by ${memory.guest_name || 'Anonymous'}`}
                    fill
                    className="object-cover"
                />
            )}
            
            {memory.is_approved && (
                <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg">
                    ✓ In Gallery
                </div>
            )}
        </div>

        {/* Info & Actions */}
        <div className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="w-4 h-4" />
                <span className="truncate">{memory.guest_name || 'Anonymous Guest'}</span>
            </div>
            
            <div className="text-xs text-muted-foreground">
                {new Date(memory.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                })}
            </div>

            <Button
                onClick={() => onToggleApproval(memory.id, memory.is_approved)}
                className={`w-full py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition-all ${
                    memory.is_approved
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-orange-500 text-white hover:bg-orange-600'
                }`}
            >
                {memory.is_approved ? (
                    <>
                    <Check className="w-4 h-4" />
                    Approved
                    </>
                ) : (
                    <>
                    <X className="w-4 h-4" />
                    Click to Approve
                    </>
                )}
            </Button>

            <Button
                onClick={() => onDownload(memory.url, `memory-${memory.id}`)}
                className="w-full py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors text-sm"
            >
                Download
            </Button>
        </div>
        </div>
    )
}