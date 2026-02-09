import { VaultCard } from "./vault-card"


interface Memory {
    id: string
    guest_name: string | null
    url: string
    is_approved: boolean
    created_at: string
}

interface MemoriesGridProps {
    memories: Memory[]
    filter: 'all' | 'approved' | 'pending'
    onToggleApproval: (id: string, currentStatus: boolean) => void
    onDownload: (url: string, filename: string) => void
}

export function VaultGalleryGrid({ 
    memories, 
    filter,
    onToggleApproval, 
    onDownload 
} : MemoriesGridProps) {
    if (memories.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                {filter === 'all' 
                    ? 'No memories uploaded yet. Share the link with your guests!'
                    : `No ${filter} memories yet.`
                }
                </p>
            </div>
        )
    }

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
        {memories.map((memory) => (
            <VaultCard
                key={memory.id}
                memory={memory}
                onToggleApproval={onToggleApproval}
                onDownload={onDownload}
            />
        ))}
    </div>
  )
}