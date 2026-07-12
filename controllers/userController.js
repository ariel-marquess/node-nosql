const User = require('../models/user');

const createUser = async (req, res) => {
    try{
        const user = new User(req.body);
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({message: 'Erro ao criar o usuário', error: error.message});
    }
}

const listUsers = async (req, res) => {
    try{
        const user = await User.find().exec();
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({message: 'Erro ao listar usuários', error: error.message});
    }
}

const updateUser = async (req, res) => {
    try{
        const { id } = req.params;
        const updatedUser = await User.findByIdAndUpdate(id, req.body, {
            new: true
        });
        if(!updatedUser){
            return res.status(404).json({message: 'Endereço de usuário não encontrado'})
        }
        res.status(200).json({message: 'Usuário atualizado com sucesso'});
    } catch (error) {
        res.status(500).json({message: 'Erro ao atualizar usuário', error: error.message});
    }
}

const deleteUser = async (req, res) => {
    try{
        const { id } = req.params;
        const userDeleted = await User.findByIdAndDelete(id);
        if (!userDeleted){
            return res.status(404).json({message: 'Endereço de usuário não encontrado'})
        }
        res.status(200).json({message: 'Usuário deletado com sucesso'});
    } catch (error) {
        res.status(500).json({message: 'Erro ao deletar usuário', error: error.message});
    }
}

module.exports = {createUser, listUsers, updateUser, deleteUser};