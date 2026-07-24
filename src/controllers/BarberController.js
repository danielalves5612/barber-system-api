import User from "../models/UserModel.js";

async function index(req, res){

    try{
        const barbers = await User.findAll({
            where: {
                role: "barbeiro"
            },
            attributes: ["id", "nome"]
        })

        return res.status(200).json(barbers)
    }catch(e){
        return res.status(500).json({
            errors: ["Falha ao buscar barbeiros"]
        })
    }
}

export default {
    index
}