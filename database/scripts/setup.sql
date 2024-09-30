CREATE DATABASE IF NOT EXISTS template_db;
use template_db;

create table if not exists table1
(
    id int auto_increment comment 'Primary Key'
        primary key
);
