import { Button } from "@/components/ui/button"

interface FilterTabsProps {
    currentFilter: 'all' | 'approved' | 'pending'
    onFilterChange: (filter: 'all' | 'approved' | 'pending') => void
    totalCount: number
    approvedCount: number
    pendingCount: number
}

export function FilterTabs({ 
    currentFilter, 
    onFilterChange, 
    totalCount, 
    approvedCount, 
    pendingCount }: FilterTabsProps) {
        return (
            <div className="flex justify-center gap-2 mb-8">
                <Button
                    variant={currentFilter === 'all' ? 'default' : 'outline'}
                    onClick={() => onFilterChange("all")}
                >
                    All ({totalCount})
                </Button>
                <Button
                    variant={currentFilter === 'approved' ? 'default' : 'outline'}
                    onClick={() => onFilterChange("approved")}
                >
                    In Gallery ({approvedCount})
                </Button>
                <Button
                    variant={currentFilter === 'pending' ? 'default' : 'outline'}
                    onClick={() => onFilterChange("pending")}
                >
                    Pending ({pendingCount})
                </Button>
            </div>
        )
}
