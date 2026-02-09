'use client';

import {useEffect, useState} from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { AccessDenied } from './components/access-lock';
import { VaultHeader } from './components/vault-header';
import { FilterTabs } from './components/filter-tabs';
import { VaultGalleryGrid } from './components/vault-gallery-grid';
import JSZip from 'jszip';


interface VaultMemory{
    id: string;
    guest_name: string | null;
    url: string;
    is_approved: boolean;
    created_at: string;
}

const SECRET_KEY = 'love25';


export default function MemoriesPage() {
    const searchParams = useSearchParams();
    const urlKey = searchParams.get('key');
    const [memories, setMemories] = useState<VaultMemory[]> ([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'approved' | 'pending'>('all');
    const [isDownloading, setIsDownloading] = useState(false)
    const [downloadProgress, setDownloadProgress] = useState(0)


    const isAuthorized = urlKey === SECRET_KEY;

    useEffect(() => {
        if(!isAuthorized) {
            setLoading(false);
            return;
        }
        fetchMemories()

    }, [isAuthorized]);

    const fetchMemories = async () => {
        try {
            const { data, error } = await supabase
                .from('memories')
                .select('*')
                .order('created_at', { ascending: false}
            );

            if(error) throw error;
            setMemories(data || []);
        } catch (error) {
            console.error('Error fetching memories:', error);
        } finally {
            setLoading(false);
        }
    }

    const toggleApproval = async (id: string, currentStatus: boolean) => {
        try {
            const {error} = await supabase
                .from('memories')
                .update({is_approved: !currentStatus})
                .eq('id', id);

            if(error) throw error;

            setMemories(prev => 
                prev.map(memory => (memory.id === id ? {...memory, is_approved: !currentStatus} : memory))
            )
        } catch (error) {
            console.log('Error updating approval status:', error);
            alert('Failed to update memory status. Please try again.');
        }
    }

    const downloadFile = async (url: string, filename: string) => {
        try{
            // fetch file as blob
            const response = await fetch(url)
            const blob = await response.blob()

            // create a temporary url for the blob

            const blobURL = URL.createObjectURL(blob)

            // get file extensions from URL

            const urlPart = url.split(".")
            let extension = urlPart[urlPart.length -1].split('?')[0]

            // convert .mov to .mp4 for better compatibility

            if (extension.toLowerCase() === 'mov') {
                extension = 'mp4'
            }

            // create download link
            const link = document.createElement('a');
            link.href = blobURL;
            link.download = `${filename}.${extension}`;
            // link.target = '_blank';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // cleanup the blob url
            URL.revokeObjectURL(blobURL)
        }catch (error) {
            console.error('Download failed', error)
            window.open(url, '_blank');
        }
    }

    const downloadAllMemories = async () => {
        const memoriestoDownload = filteredMemories
        const confirmDownload = confirm(`You are about to download ${memoriestoDownload.length} memories. Do you want to proceed?`);
        if(!confirmDownload) return;

        setIsDownloading(true);
        setDownloadProgress(0);

        try {
            const zip = new JSZip();
            const total = memoriestoDownload.length

            for (let i = 0; i < memoriestoDownload.length; i++) {
                const memory = memoriestoDownload[i];

                try {
                    const response = await fetch(memory.url);
                    const blob = await response.blob();

                    // get file extension from url
                    const urlPart = memory.url.split('.')
                    let urlExtension = urlPart[urlPart.length -1].split('?')[0]

                    // Convert .mov to .mp4 for better compatibility
                    if (urlExtension.toLowerCase() === 'mov') {
                        urlExtension = 'mp4'
                    }

                    const date = new Date(memory.created_at).toISOString().split('T')[0]
                    const guestName = (memory.guest_name || 'ai-affairs-guest').replace(/\s+/g, '-').toLowerCase();
                    const filename = `${date}-${guestName}-${memory.id}.${urlExtension}`;

                    zip.file(filename, blob);
                    setDownloadProgress(Math.round(((i+1) /total) * 100));
                } catch (error) {
                    console.error('Failed to download memory', error);
                }
            }
            const zipBlob = await zip.generateAsync({type: 'blob'});

            const link = document.createElement('a')
            link.href = URL.createObjectURL(zipBlob)
            link.download = `wedding-memories-${new Date().toISOString().split('T')[0]}.zip`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            
            URL.revokeObjectURL(link.href)
        } catch(error) {
            console.error('Zip creation error', error);
            alert('Failed to download memories. Please try again.');
        } finally {
            setIsDownloading(false);
            setDownloadProgress(0);
        }
    }

    const filteredMemories = memories.filter(memory => {
        if(filter === 'approved') return memory.is_approved;
        if(filter === 'pending') return !memory.is_approved;
        return true;
    })

    if(!isAuthorized) {
        return <AccessDenied/>
    }

    if(loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <p className="text-muted-foreground">Loading your memories...</p>
                </div>
            </div>
        )
    }

    return (
        <>
            <div className=' mx-auto'>
                <VaultHeader
                    totalMemories={memories.length}
                    approvedCount={memories.filter(m => m.is_approved).length}
                    pendingCount={memories.filter(m => !m.is_approved).length}
                    onDownload={downloadAllMemories}
                    isDownloading = {isDownloading}
                    downloadProgress={downloadProgress}
                    hasMemories={filteredMemories.length > 0}
                />

                <FilterTabs
                    currentFilter={'all'}
                    onFilterChange={setFilter}
                    totalCount={memories.length}
                    approvedCount={memories.filter(m => m.is_approved).length}
                    pendingCount={memories.filter(m => !m.is_approved).length}
                
                />

                <VaultGalleryGrid
                    memories={filteredMemories}
                    filter={filter}
                    onToggleApproval={toggleApproval}
                    onDownload={downloadFile}
                
                />
            </div>
            Hello Vault
        </>
    );
}







// 'use client';

// import {useEffect, useState} from 'react';
// import { supabase } from '@/lib/supabase';
// import { Loader2 } from 'lucide-react';
// import { useSearchParams } from 'next/navigation';
// import { AccessDenied } from './components/access-lock';
// import { VaultHeader } from './components/vault-header';
// import { FilterTabs } from './components/filter-tabs';
// import { VaultGalleryGrid } from './components/vault-gallery-grid';
// import JSZip from 'jszip';


// interface VaultMemory{
//     id: string;
//     guest_name: string | null;
//     url: string;
//     is_approved: boolean;
//     created_at: string;
// }

// const SECRET_KEY = 'love25';


// export default function MemoriesPage() {
//     const searchParams = useSearchParams();
//     const urlKey = searchParams.get('key');
//     const [memories, setMemories] = useState<VaultMemory[]> ([]);
//     const [loading, setLoading] = useState(true);
//     const [filter, setFilter] = useState<'all' | 'approved' | 'pending'>('all');
//     const [isDownloading, setIsDownloading] = useState(false)
//     const [downloadProgress, setDownloadProgress] = useState(0)


//     const isAuthorized = urlKey === SECRET_KEY;

//     useEffect(() => {
//         if(!isAuthorized) {
//             setLoading(false);
//             return;
//         }
//         fetchMemories()

//     }, [isAuthorized]);

//     const fetchMemories = async () => {
//         try {
//             const { data, error } = await supabase
//                 .from('memories')
//                 .select('*')
//                 .order('created_at', { ascending: false}
//             );

//             if(error) throw error;
//             setMemories(data || []);
//         } catch (error) {
//             console.error('Error fetching memories:', error);
//         } finally {
//             setLoading(false);
//         }
//     }

//     const toggleApproval = async (id: string, currentStatus: boolean) => {
//         try {
//             const {error} = await supabase
//                 .from('memories')
//                 .update({is_approved: !currentStatus})
//                 .eq('id', id);

//             if(error) throw error;

//             setMemories(prev => 
//                 prev.map(memory => (memory.id === id ? {...memory, is_approved: !currentStatus} : memory))
//             )
//         } catch (error) {
//             console.log('Error updating approval status:', error);
//             alert('Failed to update memory status. Please try again.');
//         }
//     }

//     const downloadFile = (url: string, filename: string) => {
//         const link = document.createElement('a');
//         link.href = url;
//         link.download = filename;
//         link.target = '_blank';
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//     }

//     const downloadAllMemories = async () => {
//         const memoriestoDownload = filteredMemories
//         const confirmDownload = confirm(`You are about to download ${memoriestoDownload.length} memories. Do you want to proceed?`);
//         if(!confirmDownload) return;

//         setIsDownloading(true);
//         setDownloadProgress(0);

//         try {
//             const zip = new JSZip();
//             const total = memoriestoDownload.length

//             for (let i = 0; i < memoriestoDownload.length; i++) {
//                 const memory = memoriestoDownload[i];

//                 try {
//                     const response = await fetch(memory.url);
//                     const blob = await response.blob();

//                     const urlPart = memory.url.split('.')
//                     const urlExtension = urlPart[urlPart.length -1].split('?')[0]

//                     const date = new Date(memory.created_at).toISOString().split('T')[0]
//                     const guestName = (memory.guest_name || 'ai-affairs-guest').replace(/\s+/g, '-').toLowerCase();
//                     const filename = `${date}-${guestName}-${memory.id}.${urlExtension}`;

//                     zip.file(filename, blob);
//                     setDownloadProgress(Math.round(((i+1) /total) * 100));
//                 } catch (error) {
//                     console.error('Failed to download memory', error);
//                 }
//             }
//             const zipBlob = await zip.generateAsync({type: 'blob'});

//             const link = document.createElement('a')
//             link.href = URL.createObjectURL(zipBlob)
//             link.download = `wedding-memories-${new Date().toISOString().split('T')[0]}.zip`
//             document.body.appendChild(link)
//             link.click()
//             document.body.removeChild(link)
            
//             URL.revokeObjectURL(link.href)
//         } catch(error) {
//             console.error('Zip creation error', error);
//             alert('Failed to download memories. Please try again.');
//         } finally {
//             setIsDownloading(false);
//             setDownloadProgress(0);
//         }
//     }

//     const filteredMemories = memories.filter(memory => {
//         if(filter === 'approved') return memory.is_approved;
//         if(filter === 'pending') return !memory.is_approved;
//         return true;
//     })

//     if(!isAuthorized) {
//         return <AccessDenied/>
//     }

//     if(loading) {
//         return (
//             <div className="min-h-screen flex items-center justify-center bg-background">
//                 <div className="flex flex-col items-center gap-4">
//                     <Loader2 className="w-8 h-8 animate-spin text-primary" />
//                     <p className="text-muted-foreground">Loading your memories...</p>
//                 </div>
//             </div>
//         )
//     }

//     return (
//         <>
//             <div className=' mx-auto'>
//                 <VaultHeader
//                     totalMemories={memories.length}
//                     approvedCount={memories.filter(m => m.is_approved).length}
//                     pendingCount={memories.filter(m => !m.is_approved).length}
//                     onDownload={downloadAllMemories}
//                     isDownloading = {isDownloading}
//                     downloadProgress={downloadProgress}
//                     hasMemories={filteredMemories.length > 0}
//                 />

//                 <FilterTabs
//                     currentFilter={'all'}
//                     onFilterChange={setFilter}
//                     totalCount={memories.length}
//                     approvedCount={memories.filter(m => m.is_approved).length}
//                     pendingCount={memories.filter(m => !m.is_approved).length}
                
//                 />

//                 <VaultGalleryGrid
//                     memories={filteredMemories}
//                     filter={filter}
//                     onToggleApproval={toggleApproval}
//                     onDownload={downloadFile}
                
//                 />
//             </div>
//             Hello Vault
//         </>
//     );
// }
