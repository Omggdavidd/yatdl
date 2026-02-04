package com.example.cis4900.spring.template.notes.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.LocalDate;

@Entity // This tells Hibernate to make a table out of this class
public class Note {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String text;

    private Integer stat;

    private LocalDate due;

    public Note() {

    }

    public Note(Integer id, String text, Integer stat, LocalDate due) {
        this.id = id;
        this.text = text;
        this.stat = 0;
        this.due = LocalDate.now();
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public Integer getStat() {
        return stat;
    }
    
    public void setStat(Integer stat) {
        this.stat = stat;
    }

    public LocalDate getDue(){
        return this.due;
    }

    public void setDue(LocalDate due){
        this.due = due;
    }
}