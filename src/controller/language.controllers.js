import { getConnection } from "../database/database.js";

const getLanguages = async (req, res) => {
    try {
        const connection = await getConnection();
        const [rows] = await connection.query("SELECT id, name, programmers FROM language");
        res.json(rows);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

const addLanguage = async (req, res) => {
    try {
        const { name, programmers } = req.body;
        const connection = await getConnection();
        const [rows] = await connection.query("INSERT INTO language SET?",language);
        res.json("addLanguage");
    } catch (error) {
        res.status(500).send(error.message);
    }
};
export const methods = {
    getLanguages,
    addLanguage
};
