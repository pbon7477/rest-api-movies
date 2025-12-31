import mysql from 'mysql2/promise';

/* const config = {
    host:'localhost',
    user:'root',
    password:'123456',
    database:'moviesdb',
    port:3306
}; */

const config = {
    host:'viwqfv.h.filess.io',
    user:'moviesdb_fishmelted',
    password:'ce61398b031d6c325c3b95ff48173e3f2fd2553d',
    database:'moviesdb_fishmelted',
    port:61001
};



const connection = await mysql.createConnection(config);



export class MovieModel {
    static async getAll(){
        let result = await connection.query('SELECT * FROM movies');      
        return result;

    }

    static async getById(id){
        let result = await connection.query('SELECT * FROM movies WHERE id=?;',[id]);
        return result; 
    }


    static async create({id,title,year,director,duration,poster,rate}){    

        let result = connection.query( 
            `INSERT INTO movies(id,title,year,director,duration,poster,rate)
             VALUES (?, ?, ?, ?, ?, ?, ?);`,[id,title,year,director,duration,poster,rate]);

        return result;    

    }


    static async update({id,title,year,director,duration,poster,rate}){

        let movie_update = connection.query(
            `UPDATE movies SET title= ? , year = ?, director=?,duration=?,poster=?,rate=? WHERE id = ?;`,[title,year,director,duration,poster,rate,id])
        
        return movie_update;
    }



    static async delete(id){

        let rest = await connection.query(
            `DELETE FROM movies WHERE id = ?;`,[id]);

        return rest;

    }
}