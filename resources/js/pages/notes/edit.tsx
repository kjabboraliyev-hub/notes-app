import { Head, Link, useForm } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Note = { id: number; title: string; body: string };

export default function Edit({ note }: { note: Note }) {
    const form = useForm({ title: note.title, body: note.body });

    function submit(e: FormEvent) {
        e.preventDefault();
        form.put(`/notes/${note.id}`);
    }

    return (
        <>
            <Head title="Eslatmani tahrirlash" />

            <div className="mx-auto w-full max-w-2xl space-y-6 p-4 md:p-8">
                <Link
                    href="/notes"
                    className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm"
                >
                    <ArrowLeft className="size-4" /> Orqaga
                </Link>

                <h1 className="text-2xl font-semibold tracking-tight">
                    Eslatmani tahrirlash
                </h1>

                <form
                    onSubmit={submit}
                    className="bg-card space-y-4 rounded-xl border p-5 shadow-xs"
                >
                    <div className="space-y-2">
                        <Label htmlFor="title">Sarlavha</Label>
                        <Input
                            id="title"
                            value={form.data.title}
                            onChange={(e) =>
                                form.setData("title", e.target.value)
                            }
                        />
                        {form.errors.title && (
                            <p className="text-destructive text-sm">
                                {form.errors.title}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="body">Matn</Label>
                        <textarea
                            id="body"
                            rows={8}
                            value={form.data.body}
                            onChange={(e) =>
                                form.setData("body", e.target.value)
                            }
                            className="border-input focus-visible:ring-ring/50 w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-[3px]"
                        />
                        {form.errors.body && (
                            <p className="text-destructive text-sm">
                                {form.errors.body}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2">
                        <Button asChild variant="outline">
                            <Link href="/notes">Bekor qilish</Link>
                        </Button>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? "Saqlanmoqda…" : "Yangilash"}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
