import { pool } from "../config/db.js"

class CategoryController {
    async get(req, res) {
        try {
            const category = await pool.query('SELECT * FROM categories')

            if (category.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Categories not found'
                })
            }

            return res.status(200).json({
                success: true,
                data: category.rows
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async getByID(req, res) {
        try {
            const id = +req.params.id

            const chosenCategory = await pool.query('SELECT * FROM categories WHERE id = $1', [id])

            if (chosenCategory.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Category not found'
                })
            }

            return res.status(200).json({
                success: true,
                data: chosenCategory.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async post(req, res) {
        try {
            const { name } = req.body

            const result = await pool.query('INSERT INTO categories (name) VALUES($1) RETURNING *', [name])

            return res.status(201).json({
                success: true,
                data: result.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async put(req, res) {
        try {
            const id = +req.params.id
            const { name } = req.body

            const updatedCategory = await pool.query('UPDATE categories SET name = $1 WHERE id = $2 RETURNING name', [name, id])

            if (updatedCategory.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found category with id: ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                data: updatedCategory.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async delete(req, res) {
        try {
            const id = +req.params.id
            const deletedCategory = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING id', [id])

            if (deletedCategory.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found category with id: ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                message: 'Category deleted successfully',
                data: deletedCategory.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}

export default new CategoryController()