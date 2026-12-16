import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { Toaster, toast } from 'sonner';

export function FlashToaster() {
    const { flash } = usePage<{ flash?: { success?: string | null } }>().props;

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
    }, [flash]);

    return <Toaster richColors position="top-right" />;
}
