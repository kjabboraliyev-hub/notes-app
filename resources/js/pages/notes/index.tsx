import { Head, Link, router, useForm } from '@inertiajs/react';
import { Pencil, Search, StickyNote, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { FlashToaster } from '@/components/flash-toaster';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Note = {
    id: number;
    title: string;
    body: string;
    created_at: string;
};

const inputClass =
    'border-input placeholder:text-muted-foreground focus-visible:ring-ring/50 w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-[3px]';

export default function Index({ notes }: { notes: Note[] }) {
    const form = useForm({ title: '', body: '' });
    const [search, setSearch] = useState('');
    const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return notes;
        return notes.filter(
            (n) =>
                n.title.toLowerCase().includes(q) ||
                n.body.toLowerCase().includes(q),
        );
    }, [notes, search]);

    function submit(e: FormEvent) {
        e.preventDefault();
        form.post('/notes', {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    function confirmDelete() {
        if (!noteToDelete) return;
        router.delete(`/notes/${noteToDelete.id}`, {
            preserveScroll: true,
            onFinish: () => setNoteToDelete(null),
        });
    }

    return (
        <>
            <Head title="Eslatmalar" />
            <FlashToaster />

            <div className="mx-auto w-full max-w-4xl space-y-8 p-4 md:p-8">
                {/* Sarlavha */}
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Eslatmalar
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Fikr va vazifalaringizni shu yerda saqlang.
                    </p>
                </div>

                {/* Qo'shish formasi */}
                <form
                    onSubmit={submit}
                    className="space-y-4 rounded-xl border bg-card p-5 shadow-xs"
                >
                    <div className="space-y-2">
                        <Label htmlFor="title">Sarlavha</Label>
                        <Input
                            id="title"
                            value={form.data.title}
                            onChange={(e) =>
                                form.setData('title', e.target.value)
                            }
                            placeholder="Masalan: Dushanba rejasi"
                            maxLength={255}
                            aria-invalid={!!form.errors.title}
                        />
                        {form.errors.title && (
                            <p className="text-sm text-destructive">
                                {form.errors.title}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="body">Matn</Label>
                        <textarea
                            id="body"
                            rows={4}
                            value={form.data.body}
                            onChange={(e) =>
                                form.setData('body', e.target.value)
                            }
                            placeholder="Nimani eslab qolish kerak?"
                            className={inputClass}
                        />
                        {form.errors.body && (
                            <p className="text-sm text-destructive">
                                {form.errors.body}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                            {form.data.title.length}/255
                        </span>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? 'Saqlanmoqda…' : 'Saqlash'}
                        </Button>
                    </div>
                </form>

                {/* Qidiruv */}
                {notes.length > 0 && (
                    <div className="relative">
                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Eslatmalardan qidirish…"
                            className="pl-9"
                        />
                    </div>
                )}

                {/* Ro'yxat */}
                {notes.length === 0 ? (
                    <EmptyState
                        title="Hali eslatma yo'q"
                        text="Yuqoridagi forma orqali birinchi eslatmangizni qo'shing."
                    />
                ) : filtered.length === 0 ? (
                    <EmptyState
                        title="Hech narsa topilmadi"
                        text={`“${search}” bo'yicha natija yo'q.`}
                    />
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {filtered.map((note) => (
                            <article
                                key={note.id}
                                className="flex flex-col justify-between rounded-xl border bg-card p-5 shadow-xs transition hover:shadow-md"
                            >
                                <div className="space-y-2">
                                    <h2 className="leading-snug font-medium">
                                        {note.title}
                                    </h2>
                                    <p className="line-clamp-4 text-sm whitespace-pre-line text-muted-foreground">
                                        {note.body}
                                    </p>
                                </div>

                                <div className="mt-4 flex items-center justify-between">
                                    <time className="text-xs text-muted-foreground">
                                        {new Date(
                                            note.created_at,
                                        ).toLocaleDateString('en-GB', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                        })}
                                    </time>
                                    <div className="flex gap-1">
                                        <Button
                                            asChild
                                            variant="ghost"
                                            size="icon"
                                            aria-label="Tahrirlash"
                                        >
                                            <Link
                                                href={`/notes/${note.id}/edit`}
                                            >
                                                <Pencil className="size-4" />
                                            </Link>
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            aria-label="O'chirish"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() =>
                                                setNoteToDelete(note)
                                            }
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>

            {/* O'chirishni tasdiqlash */}
            <Dialog
                open={noteToDelete !== null}
                onOpenChange={(open) => !open && setNoteToDelete(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Eslatmani o'chirasizmi?</DialogTitle>
                        <DialogDescription>
                            “{noteToDelete?.title}” butunlay o'chiriladi. Buni
                            qaytarib bo'lmaydi.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setNoteToDelete(null)}
                        >
                            Bekor qilish
                        </Button>
                        <Button variant="destructive" onClick={confirmDelete}>
                            O'chirish
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

function EmptyState({ title, text }: { title: string; text: string }) {
    return (
        <div className="flex flex-col items-center rounded-xl border border-dashed py-14 text-center">
            <StickyNote className="mb-3 size-8 text-muted-foreground" />
            <p className="font-medium">{title}</p>
            <p className="text-sm text-muted-foreground">{text}</p>
        </div>
    );
}
