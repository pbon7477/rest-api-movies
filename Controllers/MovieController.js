import { MovieModel } from "../Models/MovieModel.js";

import {randomUUID} from 'node:crypto';

class MovieController {

    static async getAll(req, res){
        let [movies] = await MovieModel.getAll();   
        


        if(movies.length > 0){
            res.status(200);
            return res.json({longitud:movies.length,data:movies});
        }

        res.status(422);
        return res.json({message:"No hay ninguna pelicula"});

    }




    static async getById(req, res){
        const id = req.params.id;
        const [data] = await MovieModel.getById(id);
        if(data.length > 0){
            res.status(200);
            return res.json({length:data.length,data:data[0]})
        }
        
        res.status(404);
        return res.json({message:"Pelicula no encontrada"});

    }


    static async create(req, res){ 
        res.header('Access-Control-Allow-Origin','*'); 
        
       // let {title,year,director,duration,poster,genre,rate} = req.body;

        const formData = req.body;

        //Validacion     

        let new_movie= {
            id: randomUUID(),
            title:formData.title,
            year:formData.year,
            director:formData.director,
            duration:formData.duration,
            poster:formData.poster,
            rate:formData.rate
        };
        

        if(new_movie.title != ''){
            
            let result = await MovieModel.create(new_movie);

            if(result){
                res.status(200);
                return res.json({message:"Registro exitoso",new_movie:new_movie});
            }
            res.status(500);
            return res.json({message:"500 Error de servidor"});

        }

        res.status(400);
        return res.json({message:"400 Solicitud incorrecta"});




    }

    static async update(req, res){

        const formData = req.body;

        const movie = {
            id: formData.id,
            title:formData.title,
            year:formData.year,
            director:formData.director,
            duration:formData.duration,
            poster:formData.poster,
            rate:formData.rate
        };

        const movieUpdated = await MovieModel.update(movie);
      

        if(movieUpdated){
            res.status(202);
            return res.json({message:"pelicula actualizada exitosamente"});
        }

        res.status(500);        
        return res.json({message:"Error de servidor"});

    }


    static async delete(req, res){
        let id = req.body.id;
       

        const [result] = await MovieModel.getById(id);

        if(result.length > 0){          
        
            const movie = result[0];
            const deleted = await MovieModel.delete(movie.id);           


            res.status(200);
            return res.json({message:"Pelicula eliminada exitosamente",movie_delete:movie});
        }

        res.status(404);
        return res.json({message:"No existe la pelicula", status:"404"})
       


    }



}

export default MovieController;