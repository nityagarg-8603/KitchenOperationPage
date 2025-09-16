import { useState, useEffect, useCallback } from "react";

export function usePhotoPicker(defaultSrc) {
    const [photoFile, setPhotoFile] = useState(null);
    const [photoSrc, setPhotoSrc] = useState(defaultSrc);

    const onPickPhoto = useCallback((e) => {
        const f = e.target.files;
        if (!f) return;
        setPhotoFile(f);
    }, []);

    useEffect(() => {
        if (!photoFile) {
            setPhotoSrc(defaultSrc);
            return;
        }
        const url = URL.createObjectURL(photoFile);
        setPhotoSrc(url);
        return () => URL.revokeObjectURL(url);
    }, [photoFile, defaultSrc]);

    const clearPhoto = useCallback(() => {
        setPhotoFile(null);
        setPhotoSrc(defaultSrc);
    }, [defaultSrc]);

    return { photoFile, photoSrc, onPickPhoto, clearPhoto };
}
