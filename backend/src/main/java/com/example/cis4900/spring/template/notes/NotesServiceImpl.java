package com.example.cis4900.spring.template.notes;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.cis4900.spring.template.notes.dao.NotesDao;
import com.example.cis4900.spring.template.notes.models.Note;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

@Service
public class NotesServiceImpl implements NotesService {
    @Autowired
    private NotesDao notesDao;

    @Override
    public String addNote(Note newNote) {
        try {
            notesDao.save(newNote);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Saved";
    }
    @Override
    public Note getNote(Integer id) {
        return notesDao.findById(id).get();
    }

    @Override
    public String updateNote(Note updatedNote) {
        try {
            notesDao.save(updatedNote);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Updated";
    }

    @Override
    public String deleteNote(Integer id) {
        try {
            notesDao.deleteById(id);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Deleted";
    }

    @Override
    public Iterable<Note> allNotes() {
        return notesDao.findAll();
    }

    @Override
    public Integer count() {
        return notesDao.getCount();
    }

    @Override
    public Iterable<Note> allNotes(String sortBy, String sortOrder) {
        List<Note> notesList = StreamSupport.stream(notesDao.findAll().spliterator(), false).collect(Collectors.toList());

        if (sortBy != null && !sortBy.isEmpty()) {
            Comparator<Note> comparator = null;

            if ("stat".equalsIgnoreCase(sortBy)) {
                comparator = Comparator.comparing(Note::getStat);
            }
            else if ("due".equalsIgnoreCase(sortBy)) {
                comparator = Comparator.comparing(Note::getDue, Comparator.nullsLast(Comparator.naturalOrder()));
            }

            if (comparator != null) {
                if ("desc".equalsIgnoreCase(sortOrder)) {
                    comparator = comparator.reversed();
                }
                notesList.sort(comparator);
            }
        }
        return notesList;
    }
}