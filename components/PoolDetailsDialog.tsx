import { useEffect, useId, useRef } from 'react';
import type { Carpool } from '@prisma/client';
import PoolDetails from './PoolDetails';

export default function PoolDetailsDialog({ pool, onClose }: { pool: Carpool; onClose: () => void }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) event.currentTarget.close();
            }}
            className="m-auto w-11/12 max-w-lg max-h-[85dvh] overflow-y-auto rounded border-8 border-primary bg-card-bg text-black shadow-xl backdrop:bg-black/50"
        >
            <div className="relative p-5 md:p-6">
                <button
                    type="button"
                    aria-label="Close pool details"
                    onClick={() => dialogRef.current?.close()}
                    className="absolute right-3 top-3 h-10 w-10 rounded-slight text-2xl hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                    ×
                </button>
                <PoolDetails pool={pool} titleId={titleId} />
            </div>
        </dialog>
    );
}
