# mongo-db
## non-relational db
## relation = tables
## rows = tuples
## columns = attributes

## data is stored in json format i.e schemaless

MVC ARCH 
modal - it depicts the structure of a mongodb collections
view  - wrt font end- react js
controller - logical part
    >>books.controllers.js
    >>users.controllers.js
  

schema >>
id  : string
name : string
age : number
gender : char || varchar

modal >>
id: 123
name: devtown
age: 23
gender: 'f'





foreign key :
>> referential intigrity
user table                 books table
issued book 2(foreignkey)  issuedbook:2(primary key)



DTO DATA TRANSFER OBJECT
var obj1 :{
    name 
    age
    id
    gender
}
||
||
||DTO transfering of data from one obj to another obj
||
||
var obj2 :{
    name 
    age
    id
    gender
}