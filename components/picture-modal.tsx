// picture-modal.tsx
import { Dialog, DialogContent } from "./ui/dialog"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface LightBoxModalProps {
    images: { src: string; alt: string }[]
    currentIndex: number
    onClose: () => void
    onNavigate: (index: number) => void
}

export const LightBoxModal = ({ images, currentIndex, onClose, onNavigate }: LightBoxModalProps) => {
    const handlePrevious = () => {
        onNavigate(currentIndex === 0 ? images.length - 1 : currentIndex - 1)
    }

    const handleNext = () => {
        onNavigate(currentIndex === images.length - 1 ? 0 : currentIndex + 1)
    }

    return (
        <Dialog open={true} onOpenChange={onClose}>
            <DialogContent className="max-w-7xl w-full h-[90vh] p-0">
                {/* Image container */}
                <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                        src={images[currentIndex].src}
                        alt={images[currentIndex].alt}
                        fill
                        className="md:object-contain object-contain"
                    />
                </div>

                {/* Navigation buttons */}
                <button
                    onClick={handlePrevious}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                    <ChevronLeft className="w-8 h-8" />
                </button>

                <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                    <ChevronRight className="w-8 h-8" />
                </button>

                {/* Image counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-black/50 text-white text-sm">
                    {currentIndex + 1} / {images.length}
                </div>
            </DialogContent>
        </Dialog>
    )
}