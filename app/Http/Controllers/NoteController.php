<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NoteController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('notes/index', [
            'notes' => Note::latest()->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'body' => ['required', 'string'],
        ]);

        Note::create($data);

        return to_route('notes.index')->with('success', 'Eslatma saqlandi.');
    }

    public function edit(Note $note): Response
    {
        return Inertia::render('notes/edit', [
            'note' => $note,
        ]);
    }

    public function update(Request $request, Note $note): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'body' => ['required', 'string'],
        ]);

        $note->update($data);

        return to_route('notes.index')->with('success', 'Eslatma yangilandi.');
    }

    public function destroy(Note $note): RedirectResponse
    {
        $note->delete();

        return to_route('notes.index')->with('success', "Eslatma o'chirildi.");
    }
}
