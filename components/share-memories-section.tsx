'use client'

import { useState } from 'react'
import { Image as ImageIcon, Upload, X, Loader2 } from 'lucide-react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'

export function ShareMemories() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [guestName, setGuestName] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  const CLOUDINARY_UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_PRESET

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    
    // Client-side file size validation (200MB limit)
    const MAX_SIZE = 200 * 1024 * 1024
    const validFiles = files.filter(file => {
      if (file.size > MAX_SIZE) {
        alert(`${file.name} is too large. Maximum size is 200MB.`)
        return false
      }
      return true
    })
    
    setSelectedFiles(prev => [...prev, ...validFiles])
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const uploadToCloudinary = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET!)
    formData.append('folder', 'wedding-memories')

    const resourceType = file.type.startsWith('video/') ? 'video' : 'image'
    
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`,
      {
        method: 'POST',
        body: formData,
      }
    )

    if (!response.ok) {
      throw new Error('Cloudinary upload failed')
    }

    const data = await response.json()
    return data.secure_url
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (selectedFiles.length === 0) {
      alert('Please select at least one photo or video')
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    try {
      const totalFiles = selectedFiles.length
      let uploadedCount = 0

      // Upload each file to Cloudinary
      for (const file of selectedFiles) {
        // Upload to Cloudinary
        const cloudinaryUrl = await uploadToCloudinary(file)

        // Save to Supabase
        const { error } = await supabase
          .from('memories')
          .insert({
            url: cloudinaryUrl,
            guest_name: guestName || 'Anonymous Guest',
            is_approved: false,
          })

        if (error) {
          console.error('Supabase error:', error)
          throw error
        }

        uploadedCount++
        setUploadProgress(Math.round((uploadedCount / totalFiles) * 100))
      }

      setUploadSuccess(true)
      setSelectedFiles([])
      setGuestName('')
      
      setTimeout(() => {
        setUploadSuccess(false)
        setUploadProgress(0)
      }, 5000)

    } catch (error) {
      console.error('Upload error:', error)
      alert('Upload failed. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background py-20">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/images/vase-terrace-bcg.png)",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/60 to-foreground pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="font-playfair text-4xl md:text-5xl text-white font-light mb-4">
              Share Your Memories
            </h2>
            <p className="font-montserrat text-white/90 text-lg">
              Capture and share special moments from our celebration
            </p>
          </div>

          {/* Upload Form Card */}
          <div className="bg-card/75 backdrop-blur-sm border border-border/50 rounded-2xl p-6 md:p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input (Optional) */}
              <div>
                <label className="block font-montserrat text-sm text-muted-foreground mb-2">
                  Your name (optional)
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              {/* File Upload Button */}
              <div className="space-y-3">
                <p className="font-montserrat text-sm text-muted-foreground">
                  Choose photos or videos from your device
                </p>
                
                <label className="flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all">
                  <ImageIcon className="w-12 h-12 text-primary" />
                  <span className="font-montserrat text-base text-foreground font-medium">
                    Select Photos & Videos
                  </span>
                  <span className="font-montserrat text-xs text-muted-foreground">
                    You can select multiple files (max 10MB each)
                  </span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    multiple
                  />
                </label>
              </div>

              {/* Preview Selected Files */}
              {selectedFiles.length > 0 && (
                <div className="space-y-2">
                  <p className="font-montserrat text-sm text-muted-foreground">
                    Selected files ({selectedFiles.length})
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedFiles.map((file, index) => (
                      <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-muted group">
                        {file.type.startsWith('image/') ? (
                          <Image
                            src={URL.createObjectURL(file)}
                            alt={file.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center">
                            <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            <span className="text-xs text-muted-foreground mt-1">Video</span>
                          </div>
                        )}
                        
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="absolute top-1 right-1 p-1 bg-black/70 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload Progress */}
              {isUploading && uploadProgress > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Success Message */}
              {uploadSuccess && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="font-montserrat text-green-800 text-center font-medium">
                    ✓ Thank you! Your memories have been shared with Aishah & Ibrahim
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isUploading || selectedFiles.length === 0}
                className="w-full py-4 bg-primary text-white rounded-lg font-montserrat font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Uploading {uploadProgress}%
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    Share Memories
                  </>
                )}
              </button>
            </form>

            {/* Privacy Note */}
            <p className="mt-6 text-xs text-center text-muted-foreground font-montserrat">
              Your photos and videos will be privately shared with the couple
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}



// // share-memories-section.tsx
// 'use client'

// import { useState } from 'react'
// import { Camera, Video, Image as ImageIcon, Upload, X, Loader2 } from 'lucide-react'
// import Image from 'next/image'

// interface Memory {
//   id: string
//   type: 'image' | 'video'
//   url: string
//   name: string
//   uploaderName?: string
//   timestamp: Date
// }

// export function ShareMemories() {
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
//   const [uploaderName, setUploaderName] = useState('')
//   const [isUploading, setIsUploading] = useState(false)
//   const [uploadSuccess, setUploadSuccess] = useState(false)

//   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = Array.from(e.target.files || [])
//     setSelectedFiles(prev => [...prev, ...files])
//   }

//   const removeFile = (index: number) => {
//     setSelectedFiles(prev => prev.filter((_, i) => i !== index))
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
    
//     if (selectedFiles.length === 0) {
//       alert('Please select at least one photo or video')
//       return
//     }

//     setIsUploading(true)

//     try {
//       // Create FormData for file upload
//       const formData = new FormData()
//       selectedFiles.forEach(file => {
//         formData.append('files', file)
//       })
//       formData.append('uploaderName', uploaderName || 'Anonymous Guest')

//       // TODO: Replace with your actual API endpoint
//       const response = await fetch('/api/upload-memories', {
//         method: 'POST',
//         body: formData,
//       })

//       if (response.ok) {
//         setUploadSuccess(true)
//         setSelectedFiles([])
//         setUploaderName('')
        
//         // Reset success message after 3 seconds
//         setTimeout(() => setUploadSuccess(false), 3000)
//       } else {
//         alert('Upload failed. Please try again.')
//       }
//     } catch (error) {
//       console.error('Upload error:', error)
//       alert('Something went wrong. Please try again.')
//     } finally {
//       setIsUploading(false)
//     }
//   }

//   return (
//     <section className="relative min-h-screen w-full overflow-hidden bg-background py-20">
//       {/* Background image with overlay */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage: "url(/images/vase-terrace-bcg.png)",
//           backgroundPosition: "center",
//           backgroundAttachment: "fixed",
//         }}
//       />
//       <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/60 to-foreground pointer-events-none" />

//       {/* Content */}
//       <div className="relative z-10 flex items-center justify-center px-4 py-10">
//         <div className="w-full max-w-2xl">
//           {/* Header - Outside the card */}
//           <div className="text-center mb-8">
//             <h2 className="font-playfair text-4xl md:text-5xl text-white font-light mb-4">
//               Share Your Memories
//             </h2>
//             <p className="font-montserrat text-white/90 text-lg">
//               Capture and share special moments from our celebration
//             </p>
//           </div>

//           {/* Upload Form Card */}
//           <div className="bg-card/75 backdrop-blur-sm border border-border/50 rounded-2xl p-6 md:p-8 shadow-2xl">
//             <form onSubmit={handleSubmit} className="space-y-6">
//               {/* Name Input (Optional) */}
//               <div>
//                 <label className="block font-montserrat text-sm text-muted-foreground mb-2">
//                   Your name (optional)
//                 </label>
//                 <input
//                   type="text"
//                   value={uploaderName}
//                   onChange={(e) => setUploaderName(e.target.value)}
//                   placeholder="Enter your name"
//                   className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
//                 />
//               </div>

//               {/* File Upload Buttons - WhatsApp Style */}
//               <div className="space-y-3">
//                 <p className="font-montserrat text-sm text-muted-foreground">
//                   Add photos or videos
//                 </p>
                
//                 <div className="grid grid-cols-2 gap-3">

//                   {/* Gallery Button */}
//                   <label className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all col-span-2">
//                     <ImageIcon className="w-8 h-8 text-primary" />
//                     <span className="font-montserrat text-sm text-foreground">
//                       Choose from Gallery
//                     </span>
//                     <input
//                       type="file"
//                       accept="image/*,video/*"
//                       onChange={handleFileSelect}
//                       className="hidden"
//                       multiple
//                     />
//                   </label>
//                 </div>
//               </div>

//               {/* Preview Selected Files */}
//               {selectedFiles.length > 0 && (
//                 <div className="space-y-2">
//                   <p className="font-montserrat text-sm text-muted-foreground">
//                     Selected files ({selectedFiles.length})
//                   </p>
//                   <div className="grid grid-cols-3 gap-2">
//                     {selectedFiles.map((file, index) => (
//                       <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-muted group">
//                         {file.type.startsWith('image/') ? (
//                           <Image
//                             src={URL.createObjectURL(file)}
//                             alt={file.name}
//                             fill
//                             className="object-cover"
//                           />
//                         ) : (
//                           <div className="w-full h-full flex items-center justify-center">
//                             <Video className="w-8 h-8 text-muted-foreground" />
//                           </div>
//                         )}
                        
//                         {/* Remove button */}
//                         <button
//                           type="button"
//                           onClick={() => removeFile(index)}
//                           className="absolute top-1 right-1 p-1 bg-black/70 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
//                         >
//                           <X className="w-4 h-4 text-white" />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {/* Success Message */}
//               {uploadSuccess && (
//                 <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
//                   <p className="font-montserrat text-green-800 text-center">
//                     ✓ Your memories have been shared successfully!
//                   </p>
//                 </div>
//               )}

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 disabled={isUploading || selectedFiles.length === 0}
//                 className="w-full py-4 bg-primary text-white rounded-lg font-montserrat font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
//               >
//                 {isUploading ? (
//                   <>
//                     <Loader2 className="w-5 h-5 animate-spin" />
//                     Uploading...
//                   </>
//                 ) : (
//                   <>
//                     <Upload className="w-5 h-5" />
//                     Share Memories
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Privacy Note */}
//             <p className="mt-6 text-xs text-center text-muted-foreground font-montserrat">
//               Your photos and videos will be shared with the couple and may be displayed during the reception
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }