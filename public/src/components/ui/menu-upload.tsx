import { Button } from '../common/button';
import { Overlay } from '../common/overlay';
import { processFiles } from '../../util/jszip'
import { UploadCloud, Loader2 } from 'lucide-react';
import React, { useCallback, useState } from 'react';

interface MenuUploadProps {
    isOpen: boolean;
    onClose: () => void;
    onUpload: (sounds: { name: string, blob: Blob }[]) => Promise<void>;
}

export const MenuUpload: React.FC<MenuUploadProps> = ({ isOpen, onClose, onUpload }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFiles = useCallback(async (files: FileList | File[]) => {
        setIsProcessing(true);
        try {
            const extracted = await processFiles(files);
            if (extracted.length > 0) {
                await onUpload(extracted);
                onClose();
            } else {
                alert("Nessun file valido.");
            }
        } catch (e) {
            alert("Errore nel processare i file.");
            console.error(e);
        } finally {
            setIsProcessing(false);
        }
    }, [onClose, onUpload]);

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files);
    }, [handleFiles]);

    return (
        <Overlay isOpen={isOpen} onClose={onClose} title="Carica nuovo suono">
            <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${isDragging ? 'border-blue-500 bg-blue-500/10' : 'border-slate-600 hover:border-slate-500'
                    }`}
            >
                {isProcessing ? (
                    <div className="flex flex-col items-center gap-4 text-slate-300">
                        <Loader2 className="animate-spin text-blue-500" size={48} />
                        <p>Processando...</p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-4 text-slate-300">
                        <UploadCloud size={48} className={isDragging ? 'text-blue-500' : 'text-slate-400'} />
                        <p className="font-medium">Permessi file '.mp3' o cartelle '.zip'</p>
                        <label>
                            <Button variant="secondary" onClick={() => document.getElementById('fileUpload')?.click()}>
                                Cerca file
                            </Button>
                            <input
                                id="fileUpload"
                                type="file"
                                multiple
                                accept=".mp3,audio/mpeg,.zip,application/zip"
                                className="hidden"
                                onChange={(e) => e.target.files && handleFiles(e.target.files)}
                            />
                        </label>
                    </div>
                )}
            </div>
        </Overlay>
    );
};
