<?php

use App\Models\Note;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('a note can be added', function () {
    $this->post('/notes', [
        'title' => 'JLPT N2',
        'body' => '2 ta dokkai qilish',
    ])->assertRedirect('/notes');

    $this->assertDatabaseHas('notes', [
        'title' => 'JLPT N2',
        'body' => '2 ta dokkai qilish',
    ]);
});

test('a note can be edited', function () {
    $note = Note::create(['title' => 'Eski', 'body' => 'Eski matn']);

    $this->put("/notes/{$note->id}", [
        'title' => 'Yangi',
        'body' => 'Yangi matn',
    ])->assertRedirect('/notes');

    expect($note->fresh()->title)->toBe('Yangi');
    expect($note->fresh()->body)->toBe('Yangi matn');
});

test('a note can be deleted', function () {
    $note = Note::create(['title' => 'Vaqtincha', 'body' => 'Matn']);

    $this->delete("/notes/{$note->id}")->assertRedirect('/notes');

    $this->assertDatabaseMissing('notes', ['id' => $note->id]);
});
