const express = require("express");
const users = require("../data/users.json");
const books = require("../data/books.json");

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        data: books
    });
});

router.get("/:id", (req, res) => {
    const book = books.find((each) => each.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book Not Found ${req.params.id}`
        });
    }

    res.status(200).json({
        success: true,
        data: book
    });
});

router.post("/", (req, res) => {
    const { id, title, author, year, genre, available = true } = req.body;
    const numericId = Number(id);

    if (
        !Number.isInteger(numericId) ||
        numericId < 1 ||
        !title ||
        !author ||
        !genre ||
        !Number.isInteger(Number(year)) ||
        Number(year) < 1 ||
        typeof available !== "boolean"
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid id, title, author, year, genre, and availability"
        });
    }

    if (books.some((each) => each.id === numericId)) {
        return res.status(409).json({
            success: false,
            message: `Book Already Exists with id: ${id}`
        });
    }

    const newBook = {
        id: numericId,
        title,
        author,
        year: Number(year),
        genre,
        available
    };
    books.push(newBook);

    res.status(201).json({
        success: true,
        message: "Book Created Successfully",
        data: newBook
    });
});

router.put("/:id", (req, res) => {
    const bookIndex = books.findIndex(
        (each) => each.id === Number(req.params.id)
    );

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Book Not Found ${req.params.id}`
        });
    }

    const { data } = req.body;
    if (!data || typeof data !== "object" || Array.isArray(data) || Object.keys(data).length === 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide data to update"
        });
    }

    books[bookIndex] = { ...books[bookIndex], ...data, id: books[bookIndex].id };

    res.status(200).json({
        success: true,
        data: books[bookIndex],
        message: "Book Updated Successfully"
    });
});

router.delete("/:id", (req, res) => {
    const bookIndex = books.findIndex(
        (each) => each.id === Number(req.params.id)
    );

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Book Not Found for id: ${req.params.id}`
        });
    }

    books.splice(bookIndex, 1);

    res.status(200).json({
        success: true,
        message: "Book Deleted Successfully",
        data: books
    });
});

router.get("/issued/for-users", (req, res) => {
    const issuedBooks = [];

    users.forEach((user) => {
        const userBookIds = Array.isArray(user.issuedBooks)
            ? user.issuedBooks
            : user.issuedBook === undefined
                ? []
                : [user.issuedBook];

        userBookIds.forEach((bookId) => {
            const book = books.find((each) => each.id === Number(bookId));
            if (book) {
                issuedBooks.push({
                    ...book,
                    issuedBy: user.name,
                    issuedDate: user.issuedDate,
                    returnDate: user.returnDate
                });
            }
        });
    });

    if (issuedBooks.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No Books issued yet"
        });
    }

    res.status(200).json({
        success: true,
        data: issuedBooks
    });
});

module.exports = router;
