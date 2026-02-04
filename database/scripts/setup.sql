use template_db;

drop table if exists note; 

create table if not exists note
(
    id int auto_increment comment 'Primary Key'
        primary key,
    text varchar(255) null,
    stat int,
    due date not null default current_date
);

insert into note (text, stat) values
('test', 0),
('in progress', 1);