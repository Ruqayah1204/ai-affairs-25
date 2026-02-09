'use client'

import Image from 'next/image'
import { useState } from 'react'
import { LightBoxModal } from './picture-modal';

const images = [
  { src: '/images/ai-img-1.jpg', alt: 'Photo 1' },
  { src: '/images/ai-img-5.jpg', alt: 'Photo 5' },
  { src: '/images/ai-img-7.jpg', alt: 'Photo 7' },
  { src: '/images/ai-img-3.jpg', alt: 'Photo 3' },
  { src: '/images/ai-img-4.jpg', alt: 'Photo 4' },
  { src: '/images/ai-img-8.jpg', alt: 'Photo 8' },
  { src: '/images/ai-img-2.jpg', alt: 'Photo 2' },
  { src: '/images/ai-img-6.jpg', alt: 'Photo 6' },
  
]

export function GallerySection() {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    return (
        <section className="py-10 px-4">
            <h2 className="text-4xl font-playfair text-center mb-12">Gallery</h2>

            {/* gallery grid */}
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 p-4">
                {images.map((image, index) => (
                    <div key={index} className="mb-4 break-inside-avoid cursor-pointer" onClick={() => setSelectedImage(index)} >
                        <div className="relative w-full h-auto overflow-hidden rounded-lg">
                            <Image
                            src={image.src}
                            alt={image.alt}
                            width={400}
                            height={300}
                            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    </div>
                ))}
            </div>
            
            {/* Lightbox Modal */}
            {selectedImage !== null && (
                <LightBoxModal
                    images={images}
                    currentIndex={selectedImage}
                    onClose={() => setSelectedImage(null)}
                    onNavigate={setSelectedImage}
                />
            )}
        </section>
    )
}