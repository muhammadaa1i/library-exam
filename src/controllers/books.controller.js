import { pool } from "../config/db.js"

class BooksController {
    async get(req, res) {
        try {
            const book = await pool.query('SELECT * FROM books')

            if (book.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Books not found'
                })
            }

            return res.status(200).json({
                success: true,
                message: book.rows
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

            const chosenBook = await pool.query('SELECT * FROM books WHERE id = $1', [id])

            if (chosenBook.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found book with id: ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                message: chosenBook.rows[0]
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
            const { title, author, price, category_id } = req.body

            const result = await pool.query('INSERT INTO books(title, author, price, category_id) VALUES($1, $2, $3, $4) RETURNING *', [title, author, price, category_id])

            return res.status(201).json({
                success: true,
                message: result.rows[0]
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
            const { title, author, price, category_id } = req.body

            const updatedBook = await pool.query(
                'UPDATE books SET title = $1, author = $2, price = $3, category_id = $4 WHERE id = $5 RETURNING *',
                [title, author, price, category_id, id]
            )

            if (updatedBook.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found book with id: ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                message: updatedBook.rows[0]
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

            const deleted = await pool.query('DELETE FROM books WHERE id = $1 RETURNING id, title, author', [id])

            if (deleted.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found book with id: ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                message: 'Book deleted successfully',
                data: deleted.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}

export default new BooksController()